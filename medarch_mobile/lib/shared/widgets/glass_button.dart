import 'package:flutter/material.dart';
import 'glass_container.dart';

class GlassButton extends StatelessWidget {
  final VoidCallback onPressed;
  final Widget child;
  final double? width;
  final double height;
  final Color? color;

  const GlassButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.width,
    this.height = 56.0,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onPressed,
      child: GlassContainer(
        width: width,
        height: height,
        borderRadius: 28.0,
        child: Container(
          decoration: BoxDecoration(
            color: color ?? Theme.of(context).primaryColor.withOpacity(0.2),
            borderRadius: BorderRadius.circular(28.0),
          ),
          alignment: Alignment.center,
          child: child,
        ),
      ),
    );
  }
}
