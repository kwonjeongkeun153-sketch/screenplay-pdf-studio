# GitHub Pages Publish

이 프로젝트는 GitHub Pages용 워크플로우가 이미 준비되어 있습니다.

## 1. GitHub에서 새 레포 만들기

예시 이름:

- `screenplay-pdf-studio`

## 2. 이 폴더를 새 레포로 연결

```bash
git init
git branch -M main
git add .
git commit -m "Add screenplay PDF studio"
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/screenplay-pdf-studio.git
git push -u origin main
```

## 3. GitHub Pages 확인

푸시가 끝나면 GitHub Actions가 자동으로 배포합니다.

배포 URL 형식:

```text
https://<YOUR_GITHUB_USERNAME>.github.io/screenplay-pdf-studio/
```

만약 GitHub 저장소에서 한 번 더 설정이 필요하면:

1. `Settings`
2. `Pages`
3. `Source` 또는 `Build and deployment`를 `GitHub Actions`로 선택

## 참고

- 워크플로우 파일: `.github/workflows/deploy-pages.yml`
- 실제 배포 대상 파일: `index.html`, `styles.css`, `script.js`
