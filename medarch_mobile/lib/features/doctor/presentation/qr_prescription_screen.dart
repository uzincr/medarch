import 'package:flutter/material.dart';

import 'package:qr_flutter/qr_flutter.dart';

import '../../../shared/widgets/glass_container.dart';
import '../../../shared/widgets/glass_button.dart';
import '../../../core/network/api_client.dart';

class QrPrescriptionScreen extends StatefulWidget {
  const QrPrescriptionScreen({super.key});

  @override
  State<QrPrescriptionScreen> createState() => _QrPrescriptionScreenState();
}

class _QrPrescriptionScreenState extends State<QrPrescriptionScreen> {
  final List<String> _innCatalog = [
    'Paracetamol 500mg',
    'Amoxicillin 250mg',
    'Ibuprofen 400mg',
    'Vitamin C 1000mg',
  ];

  String? _selectedMedicine;
  String? _qrData;
  bool _isLoading = false;

  Future<void> _generatePrescription() async {
    if (_selectedMedicine == null) return;
    setState(() {
      _isLoading = true;
    });

    try {
      final response = await ApiClient().dio.post('/prescriptions', data: {
        'medicine': _selectedMedicine,
        'date': DateTime.now().toIso8601String(),
      });
      
      if (mounted) {
        setState(() {
          final id = response.data['id'] ?? 'unknown_id';
          _qrData = 'prescription:$id;medicine:$_selectedMedicine;date:${DateTime.now().toIso8601String()}';
        });
      }
    } catch (e) {
      print('Failed to generate prescription API: $e');
      if (mounted) {
        setState(() {
          _qrData = 'prescription:dummy-id;medicine:$_selectedMedicine;date:${DateTime.now().toIso8601String()}';
        });
      }
    } finally {
      if (mounted) {
        setState(() {
          _isLoading = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'New Prescription',
            style: Theme.of(context).textTheme.displayMedium?.copyWith(fontSize: 24),
          ),
          const SizedBox(height: 16),
          GlassContainer(
            padding: const EdgeInsets.all(16.0),
            child: DropdownButtonHideUnderline(
              child: DropdownButton<String>(
                isExpanded: true,
                hint: const Text('Select Medicine (INN)'),
                value: _selectedMedicine,
                items: _innCatalog.map((String medicine) {
                  return DropdownMenuItem<String>(
                    value: medicine,
                    child: Text(medicine),
                  );
                }).toList(),
                onChanged: (String? newValue) {
                  setState(() {
                    _selectedMedicine = newValue;
                    _qrData = null; // reset QR code
                  });
                },
              ),
            ),
          ),
          const SizedBox(height: 32),
          if (_selectedMedicine != null) ...[
            _isLoading 
              ? const Center(child: CircularProgressIndicator())
              : GlassButton(
                  onPressed: _generatePrescription,
                  child: const Text('Generate QR Prescription'),
                ),
            const SizedBox(height: 32),
          ],
          if (_qrData != null)
            Center(
              child: GlassContainer(
                padding: const EdgeInsets.all(24.0),
                child: Column(
                  children: [
                    QrImageView(
                      data: _qrData!,
                      version: QrVersions.auto,
                      size: 200.0,
                    ),
                    const SizedBox(height: 16),
                    Text(
                      'Scan at Pharmacy',
                      style: Theme.of(context).textTheme.titleLarge,
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}
