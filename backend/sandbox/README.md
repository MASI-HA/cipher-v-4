# CIPHER Kali Sandbox Image

Build once, run everywhere scans execute:

    docker build -t cipher/kali-sandbox:latest -f sandbox/Dockerfile ./sandbox

This image is the ONLY thing the `SandboxRunner` will execute. The runner
sets `cap_drop=["ALL"]`, `security_opt=["no-new-privileges:true"]`,
`read_only=True`, memory/CPU/PID limits, and an internal-only network — so
even a misbehaving tool cannot reach the host network or metadata endpoints.
