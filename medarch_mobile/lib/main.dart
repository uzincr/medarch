import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/theme/app_theme.dart';
import 'features/auth/providers/auth_provider.dart';
import 'features/auth/presentation/login_screen.dart';
import 'features/patient/presentation/patient_dashboard.dart';
import 'features/doctor/presentation/doctor_dashboard.dart';

void main() {
  runApp(const ProviderScope(child: MedArchApp()));
}

class MedArchApp extends ConsumerWidget {
  const MedArchApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authProvider);

    return MaterialApp(
      title: 'MedArch',
      theme: AppTheme.lightTheme,
      debugShowCheckedModeBanner: false,
      home: _getHomeScreen(authState),
    );
  }

  Widget _getHomeScreen(AuthState state) {
    if (!state.isAuthenticated) {
      return const LoginScreen();
    }
    
    switch (state.role) {
      case UserRole.patient:
        return const PatientDashboard();
      case UserRole.doctor:
        return const DoctorDashboard();
      default:
        return const LoginScreen();
    }
  }
}
