FROM kalilinux/kali-rolling:latest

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

# سازگاری نام باینری httpx برای adapter
RUN which httpx && ln -sf $(which httpx) /usr/local/bin/pd-httpx || true

RUN useradd --create-home --shell /bin/false --uid 1000 cipher

WORKDIR /work
USER 1000:1000

# به‌روزرسانی templates هسته‌ها (با root موقت)
USER root
RUN nuclei -update-templates || true
USER 1000:1000

# بررسی وجود ابزارها
RUN nmap --version > /dev/null \
 && nuclei --version > /dev/null \
 && sqlmap --version > /dev/null \
 && subfinder -version > /dev/null \
 && (httpx -version > /dev/null || pd-httpx -version > /dev/null) \
 && whois --version > /dev/null \
 && dig -v > /dev/null \
 && theHarvester -h > /dev/null 2>&1 || true \
 && sherlock --help > /dev/null 2>&1 || true \
 && wafw00f --help > /dev/null 2>&1 || true

CMD ["echo", "cipher sandbox ready"]