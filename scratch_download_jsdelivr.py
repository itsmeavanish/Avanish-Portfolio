import urllib.request
import os

tech_dir = r"c:\Users\7CIN\Desktop\Avanish Portfolio\src\assets\tech"

urls = {
    "nextjs.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.png",
    "python.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.png",
    "java.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.png",
    "postgresql.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.png",
    "aws.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.png",
    "redis.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.png",
    "kafka.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.png",
    "n8n.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/n8n/n8n-original.png",
    "langchain.png": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/langchain/langchain-original.png"
}

headers = {'User-Agent': 'Mozilla/5.0'}

for filename, url in urls.items():
    dest_path = os.path.join(tech_dir, filename)
    print(f"Trying {url} for {filename}...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(dest_path, "wb") as f:
                f.write(response.read())
            print(f"SUCCESS: Downloaded {filename}")
    except Exception as e:
        print(f"Failed {filename}: {e}")
        # Fallbacks for AWS or other
        if filename == "aws.png":
            fallback_url = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.png"
            print(f"Trying fallback for AWS: {fallback_url}")
            try:
                req = urllib.request.Request(fallback_url, headers=headers)
                with urllib.request.urlopen(req) as response:
                    with open(dest_path, "wb") as f:
                        f.write(response.read())
                print("SUCCESS: Downloaded AWS on fallback")
            except Exception as fe:
                print(f"AWS fallback failed: {fe}")
        elif filename == "n8n.png":
            # n8n might not be in devicons, let's try another source or keep it as SVG/PNG
            pass
