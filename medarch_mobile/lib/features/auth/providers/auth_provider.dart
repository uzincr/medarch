import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:local_auth/local_auth.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../../core/network/api_client.dart';

enum UserRole { none, patient, doctor }

class AuthState {
  final bool isAuthenticated;
  final UserRole role;

  AuthState({this.isAuthenticated = false, this.role = UserRole.none});
}

class AuthNotifier extends Notifier<AuthState> {
  final LocalAuthentication _auth = LocalAuthentication();

  @override
  AuthState build() {
    _checkToken();
    return AuthState();
  }

  Future<void> _checkToken() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    final roleStr = prefs.getString('role');
    if (token != null && roleStr != null) {
      state = AuthState(
        isAuthenticated: true, 
        role: roleStr == 'doctor' ? UserRole.doctor : UserRole.patient
      );
    }
  }

  Future<void> loginWithBiometrics() async {
    try {
      final bool canAuthenticateWithBiometrics = await _auth.canCheckBiometrics;
      final bool canAuthenticate = canAuthenticateWithBiometrics || await _auth.isDeviceSupported();

      if (canAuthenticate) {
        final bool didAuthenticate = await _auth.authenticate(
          localizedReason: 'Please authenticate to access MedArch Patient Portal',
        );
        
        if (didAuthenticate) {
          try {
            final response = await ApiClient().dio.post('/auth/patient/login', data: {
              'deviceId': 'biometric_device',
            });
            if (response.statusCode == 200 || response.statusCode == 201) {
              final token = response.data['token'] ?? 'dummy_patient_token';
              final prefs = await SharedPreferences.getInstance();
              await prefs.setString('token', token);
              await prefs.setString('role', 'patient');
              state = AuthState(isAuthenticated: true, role: UserRole.patient);
              return;
            }
          } catch (e) {
            // fallback for development if api fails
            print('API error, falling back to dummy patient login: $e');
            final prefs = await SharedPreferences.getInstance();
            await prefs.setString('token', 'dummy_patient_token');
            await prefs.setString('role', 'patient');
            state = AuthState(isAuthenticated: true, role: UserRole.patient);
          }
        }
      }
    } catch (e) {
      // Handle error or fallback
    }
  }

  Future<void> loginAsDoctor() async {
    try {
      final response = await ApiClient().dio.post('/auth/doctor/login', data: {
        'username': 'doctor',
        'password': 'password',
      });
      if (response.statusCode == 200 || response.statusCode == 201) {
        final token = response.data['token'] ?? 'dummy_doctor_token';
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('token', token);
        await prefs.setString('role', 'doctor');
        state = AuthState(isAuthenticated: true, role: UserRole.doctor);
      }
    } catch (e) {
      // fallback for development if api fails
      print('API error, falling back to dummy doctor login: $e');
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('token', 'dummy_doctor_token');
      await prefs.setString('role', 'doctor');
      state = AuthState(isAuthenticated: true, role: UserRole.doctor);
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('token');
    await prefs.remove('role');
    state = AuthState();
  }
}

final authProvider = NotifierProvider<AuthNotifier, AuthState>(() {
  return AuthNotifier();
});
