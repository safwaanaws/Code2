# sca-e2e-vulnerable-repo

Tiny **intentionally vulnerable** multi-ecosystem project for ThreatMap SCA end-to-end testing.

Do **not** deploy this. Push to GitHub and scan with SCA enabled.

## Ecosystems included

| Ecosystem | Manifest |
|---|---|
| npm | `package.json` |
| PyPI | `requirements.txt` |
| Maven / Java | `pom.xml` + `src/main/java/...` |
| Go | `go.mod` + `main.go` |
| RubyGems | `Gemfile` |

## Expected SCA tabs

| Tab | What should trigger |
|---|---|
| **Vulnerabilities** | CVEs across npm/PyPI/Maven/Go/Ruby pins (`lodash`, `axios`, `log4j-core`, `jackson-databind`, `gin`, `nokogiri`, etc.) |
| **License risks** | Copyleft packages such as `psycopg2-binary` (LGPL) and `mysql-connector-python` (GPL) when the SBOM reports those licenses |
| **Outdated** | Packages many versions behind current registry latest |
| **End of Life** | `express@3`, `jquery@1`, `django==2.2`, `flask==1.0`, Spring Boot `2.5`, Rails `5.2` |
| **Secret Leaks** | May be empty — only fires if a downloaded package archive contains a high-confidence secret pattern |

## How to push

```bash
cd sca-e2e-vulnerable-repo
git init
git add .
git commit -m "Intentionally vulnerable multi-ecosystem SCA test target"
git remote add origin https://github.com/<you>/<repo>.git
git branch -M main
git push -u origin main
```

Then in ThreatMap: New Scan → connect/clone this repo → enable **SCA** → start scan.

You do **not** need to run `npm install`, `pip install`, `mvn`, or `go mod download` before scanning. ThreatMap/cdxgen resolves manifests during the scan.
