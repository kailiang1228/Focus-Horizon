#!/bin/bash
cd native_version
# Uses default web browser to open the file
xdg-open index.html 2>/dev/null || open index.html 2>/dev/null || echo "Please open 'index.html' in your browser."
exit 0
