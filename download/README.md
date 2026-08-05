# APK AfriPay

O ficheiro `afripay.apk` é gerado no CI (workflow **AfriPay Website**) ou localmente:

```powershell
.\tool\build_shareable.ps1 -ApkOnly
Copy-Item share\dist\afripay-teste.apk website\download\afripay.apk
```

Não versionar APKs grandes no Git — o workflow publica o artefacto em cada deploy.
