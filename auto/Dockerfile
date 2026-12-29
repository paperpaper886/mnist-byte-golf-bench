# The container that runs an entry. It is started without a network.
FROM python:3.12-slim
RUN pip install --no-cache-dir numpy==2.0.2 sympy==1.13.3
ARG TORCH=
RUN [ -z "$TORCH" ] || pip install --no-cache-dir torch==2.8.0 --index-url https://download.pytorch.org/whl/cpu
ADD https://github.com/DennisMitchell/jellylanguage/archive/70c9fd93ab009c05dc396f8cc091f72b212fb188.tar.gz /tmp/jelly.tar.gz
RUN mkdir /jelly && tar -xzf /tmp/jelly.tar.gz -C /jelly --strip-components=1 && rm /tmp/jelly.tar.gz
ENV PYTHONDONTWRITEBYTECODE=1 HOME=/tmp
