# Fetches the voice model while Vercel builds: 177 MB, too big for GitHub. Kokoro 82M, Apache 2.0.
set -e; cd "$(dirname "$0")"
[ -f kokoro.onnx ] || curl -fsSL --retry 3 -o kokoro.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.fp16.onnx
echo "c1610a859f3bdea01107e73e50100685af38fff88f5cd8e5c56df109ec880204  kokoro.onnx" | sha256sum -c -
