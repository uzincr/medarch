import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

import '../../../shared/widgets/glass_container.dart';
import '../../../shared/widgets/glass_button.dart';
import '../../../core/network/api_client.dart';

class PatientSearchScreen extends StatefulWidget {
  const PatientSearchScreen({super.key});

  @override
  State<PatientSearchScreen> createState() => _PatientSearchScreenState();
}

class _PatientSearchScreenState extends State<PatientSearchScreen> {
  final TextEditingController _pinflController = TextEditingController();
  bool _isSearching = false;
  bool _found = false;
  Map<String, dynamic>? _patientData;
  String? _errorMessage;

  Future<void> _search() async {
    if (_pinflController.text.length == 14) {
      setState(() {
        _isSearching = true;
        _found = false;
        _errorMessage = null;
      });
      
      try {
        final response = await ApiClient().dio.get('/patients/${_pinflController.text}');
        if (mounted) {
          setState(() {
            _isSearching = false;
            _found = true;
            _patientData = response.data;
          });
        }
      } catch (e) {
        if (mounted) {
          setState(() {
            _isSearching = false;
            _found = true; // Still show dummy data as fallback if api fails
            _errorMessage = 'API failed, showing dummy data';
            _patientData = {
              'fullName': 'John Doe',
              'pinfl': _pinflController.text,
              'dob': '1980-01-01',
            };
          });
          print('Patient search error: $e');
        }
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Find Patient',
            style: Theme.of(context).textTheme.displayMedium?.copyWith(fontSize: 24),
          ),
          const SizedBox(height: 16),
          GlassContainer(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 4.0),
            child: TextField(
              controller: _pinflController,
              keyboardType: TextInputType.number,
              maxLength: 14,
              decoration: const InputDecoration(
                hintText: 'Enter 14-digit PINFL',
                border: InputBorder.none,
                counterText: '',
                icon: Icon(LucideIcons.search),
              ),
              onChanged: (val) {
                if (val.length == 14) _search();
              },
            ),
          ),
          if (_errorMessage != null)
             Padding(
               padding: const EdgeInsets.only(top: 8.0),
               child: Text(_errorMessage!, style: const TextStyle(color: Colors.red)),
             ),
          const SizedBox(height: 32),
          if (_isSearching)
            const Center(child: CircularProgressIndicator())
          else if (_found && _patientData != null)
            _buildPatientCard(context),
        ],
      ),
    );
  }

  Widget _buildPatientCard(BuildContext context) {
    return GlassContainer(
      padding: const EdgeInsets.all(24.0),
      child: Column(
        children: [
          CircleAvatar(
            radius: 40,
            backgroundColor: Theme.of(context).primaryColor.withOpacity(0.2),
            child: Icon(LucideIcons.user, size: 40, color: Theme.of(context).primaryColor),
          ),
          const SizedBox(height: 16),
          Text(
            _patientData?['fullName'] ?? 'Unknown',
            style: Theme.of(context).textTheme.displayMedium?.copyWith(fontSize: 22),
          ),
          const SizedBox(height: 8),
          Text('PINFL: ${_patientData?['pinfl']}'),
          const SizedBox(height: 8),
          Text('DOB: ${_patientData?['dob']}'),
          const SizedBox(height: 24),
          GlassButton(
            height: 48,
            onPressed: () {},
            child: const Text('View Medical History'),
          ),
        ],
      ),
    );
  }
}
