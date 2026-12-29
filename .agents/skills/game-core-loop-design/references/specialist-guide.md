# Game Core Loop Design — Technical Reference

## Core Loop Diagnostics
- **Test the gray-box first:** if moving, dodging, parking, or matching isn't fun with untextured rectangles, shaders and music won't rescue it.
- **Zero dead time:** keep `gameover -> retry` under 1 second with no unskippable animations.
- **Immediate goal legibility:** player must understand what to do within 3 seconds without reading a paragraph.
