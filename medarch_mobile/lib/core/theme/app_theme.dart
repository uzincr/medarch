import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  static const Color primaryColor = Color(0xFF00C9A7); // Teal / Green
  static const Color secondaryColor = Color(0xFF4D80E4); // Light Blue
  static const Color backgroundColor = Color(0xFFF0F4F8); // Very light grey blue
  
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      primaryColor: primaryColor,
      scaffoldBackgroundColor: backgroundColor,
      textTheme: GoogleFonts.outfitTextTheme().copyWith(
        displayLarge: GoogleFonts.outfit(color: Colors.black87, fontWeight: FontWeight.bold),
        displayMedium: GoogleFonts.outfit(color: Colors.black87, fontWeight: FontWeight.bold),
        titleLarge: GoogleFonts.outfit(color: Colors.black87, fontWeight: FontWeight.w600),
        bodyLarge: GoogleFonts.outfit(color: Colors.black87),
        bodyMedium: GoogleFonts.outfit(color: Colors.black87),
      ),
      colorScheme: ColorScheme.light(
        primary: primaryColor,
        secondary: secondaryColor,
        background: backgroundColor,
        surface: Colors.white.withOpacity(0.5),
      ),
    );
  }
}
