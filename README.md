# MK iLogic Library

Autodesk Inventor 2021용 한국어 iLogic 규칙 카탈로그입니다. 도면, 부품, 조립품, 문서, 변환 및 Vault 규칙을 기능별로 찾을 수 있습니다.

- 편집 원본은 `main`의 `docs/`에 있습니다. GitHub Pages는 `gh-pages`의 루트에 있는 사이트 파일을 게시합니다. [공개 사이트](https://mkj5956.github.io/iLogic-Inventor2021-Site-MK/)
- docs/audit.html에서 커밋을 고정한 출처, 후보 파일과 중복 수, 정적 검토 기준을 확인할 수 있습니다.
- docs/rules는 수동 실행용 외부 규칙입니다. 독자 구현은 0BSD, InventorCode 예제는 MIT입니다. 라이선스 원문은 docs/licenses와 개별 코드의 표시를 참고하세요.
- agent 폴더에는 실행 경로가 비활성인 Windows 연결 시제품이 있습니다.

## 규칙 수동 사용

1. 카탈로그에서 항목을 열고 2021 정적 검토, 실제 실행, 영향 범위와 라이선스를 확인합니다.
2. 제공되는 파일을 내려받아 Inventor의 iLogic 브라우저 **외부 규칙**에 추가합니다.
3. 해당 형식의 테스트 문서나 복사본을 열어 수동 실행합니다. 한국어 조회 규칙의 출력은 iLogic 로그에서 확인할 수 있습니다.

## 검증

- [GitHub Actions 검증](https://github.com/mkj5956/iLogic-Inventor2021-Site-MK/actions/runs/48034826313)에서 카탈로그 검사, Windows Rust 테스트 및 릴리스 빌드가 통과했습니다.
- node checks/catalog.cjs로 카탈로그 참조, 코드 배포 조건과 필수 필드를 검사합니다.
- Inventor Professional 2021에서 직접 작성한 8개 외부 규칙을 실행했습니다. 새 테스트 부품(IPT), 조립품(IAM), 도면(IDW)을 사용했고 도면에는 기본 뷰와 수동 값 치수를 만들었습니다. 각 호출은 결과 코드 0을 반환했고 저장 대기 상태가 바뀌지 않았습니다. 이 테스트는 대표 경로에서 수행했습니다.
- checks/InventorSmoke.cs는 Inventor 2021이 활성 세션에 실행 중이고 iLogic 추가 기능이 켜져 있을 때 사용하는 실행 검증 코드입니다. 인수는 Inventor Bin, 규칙 폴더, Standard.ipt·.iam·.idw가 들어 있는 템플릿 폴더 순서입니다. .NET Framework x64에서 Inventor 인터롭과 Microsoft.CSharp를 참조해 빌드합니다.
- 제3자 MIT 예제는 소스 및 사용 API를 점검했습니다. Inventor 실기 실행 상태는 각 상세 카드에 표시됩니다.
