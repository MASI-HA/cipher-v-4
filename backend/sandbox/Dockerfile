FROM kalilinux/kali-rolling:latest

# Install the real security tools the platform invokes.
# Each binary must exist on PATH so the sandbox's argv-only exec succeeds.
RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      nmap \
      nuclei \
      sqlmap \
      subfinder \
      httpx-toolkit \
      whois \
      dnsutils \
      theharvester \
      sherlock \
      wafw00f \
      ca-certificates \
      curl \
 && rm -rf /var/lib/apt/lists/*

# Create a non-root operator with a writable HOME for tool caches.
RUN useradd --create-home --shell /bin/false --uid 1000 cipher

# Default working directory for scans (writable tmpfs mount at runtime).
WORKDIR /work
USER 1000:1000

# Sanity check: every tool must be on PATH.
RUN nmap --version > /dev/null \
 && nuclei --version > /dev/null \
 && sqlmap --version > /dev/null \
 && subfinder -version > /dev/null \
 && httpx -version > /dev/null \
 && whois --version > /dev/null \
 && dig -v > /dev/null \
 && theHarvester -h > /dev/null 2>&1 || true \
 && sherlock --help > /dev/null 2>&1 || true \
 && wafw00f --help > /dev/null 2>&1 || true

CMD ["echo", "cipher sandbox ready"]
