window.mkCatalog = {
  "rules": [
    {
      "id": "document-summary",
      "title": "현재 문서 정보",
      "category": "문서·환경",
      "summary": "문서명, 문서 종류, 저장 대기 상태를 확인합니다.",
      "compatibility": "2021 API 확인",
      "review": "Document.DisplayName, DocumentType 및 Dirty를 사용합니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "문서 점검",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 iLogic 도움말",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-iLogic/files/GUID-EF53484C-D750-41F8-9AB1-032B73BB071F.htm"
        },
        {
          "label": "Autodesk Inventor 2021 API · Document",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/Document.htm"
        }
      ],
      "code": "rules/document-summary.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 새 부품에서 문서 정보 경로 · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "drawing-sheet-summary",
      "title": "도면 시트 요약",
      "category": "도면",
      "summary": "시트별 도면 뷰와 치수 개수를 조회합니다.",
      "compatibility": "2021 API 확인",
      "review": "DrawingDocument.Sheets와 DrawingDimensions.Count를 사용합니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "IDW DWG 검사",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 API · DrawingDocument",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/DrawingDocument.htm"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        }
      ],
      "code": "rules/drawing-sheet-summary.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 기본 뷰와 수동 값 치수가 있는 새 IDW · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "overridden-dimensions",
      "title": "수동 값 치수 점검",
      "category": "도면",
      "summary": "활성 시트에서 값이 수동으로 덮어써진 일반 치수를 집계합니다.",
      "compatibility": "2021 API 확인",
      "review": "GeneralDimension.ModelValueOverridden을 조회합니다. 문자 접두·접미 변경은 검사 대상에서 제외됩니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "수정 오버라이드 override",
      "sources": [
        {
          "label": "Clint Brown · 모음 12",
          "url": "https://clintbrown.co.uk/2020/10/10/ilogic-show-overridden-dimensions/",
          "note": "원문은 표시 방식이 다른 관련 예제"
        },
        {
          "label": "Autodesk Inventor 2021 API · GeneralDimension_ModelValueOverridden",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/GeneralDimension_ModelValueOverridden.htm"
        }
      ],
      "code": "rules/overridden-dimensions.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 수동 값 치수 1개가 있는 새 IDW · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "detached-dimensions",
      "title": "참조가 끊긴 치수 점검",
      "category": "도면",
      "summary": "활성 시트의 연결 끊긴 일반 치수를 개수로 확인합니다.",
      "compatibility": "2021 API 확인",
      "review": "GeneralDimension.Attached를 검사합니다. 삭제 기능은 원문에 있습니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "오류 치수 sick 삭제",
      "sources": [
        {
          "label": "Clint Brown · 모음 10",
          "url": "https://clintbrown.co.uk/2020/10/28/ilogic-quick-tip-delete-sick-dimensions/",
          "note": "참조 끊긴 치수를 삭제하는 별도 원문"
        },
        {
          "label": "Autodesk Inventor 2021 API · GeneralDimension_Attached",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/GeneralDimension_Attached.htm"
        }
      ],
      "code": "rules/detached-dimensions.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 부착된 일반 치수 1개가 있는 새 IDW. 연결이 끊긴 치수 표본은 미검증 · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "drawing-view-scales",
      "title": "도면 뷰 축척 조회",
      "category": "도면",
      "summary": "활성 시트의 뷰 이름과 현재 축척을 확인합니다.",
      "compatibility": "2021 API 확인",
      "review": "DrawingView.Scale 읽기입니다. 선택·전체 적용 예시는 원문을 참고할 수 있습니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "scale 축소 배율",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 API · DrawingView_Scale",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/DrawingView_Scale.htm"
        },
        {
          "label": "InventorCode/iLogicRules · rules/drawings/change-view-scales.vb",
          "url": "https://github.com/InventorCode/iLogicRules/blob/d56fdf253c685e109959f2d0c114d785ad3862ae/rules/drawings/change-view-scales.vb",
          "note": "원문은 축척 변경"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · ViewScale_12.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/ViewScale_12.iLogicVb",
          "note": "원문은 축척과 생성일 변경"
        }
      ],
      "code": "rules/drawing-view-scales.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 기본 뷰 1개가 있는 새 IDW · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "component-counts",
      "title": "조립품 구성요소와 억제 수",
      "category": "조립품",
      "summary": "조립품 최상위 구성요소 수와 억제된 구성요소 수를 조회합니다.",
      "compatibility": "2021 API 확인",
      "review": "AssemblyComponentDefinition.Occurrences 및 ComponentOccurrence.Suppressed를 사용합니다. 하위 조립은 재귀 순회하지 않습니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "IAM BOM suppression",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 API · AssemblyComponentDefinition_Occurrences",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/AssemblyComponentDefinition_Occurrences.htm"
        },
        {
          "label": "Autodesk Inventor 2021 API · ComponentOccurrence_Suppressed",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/ComponentOccurrence_Suppressed.htm"
        }
      ],
      "code": "rules/component-counts.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 부품 1개가 배치된 새 IAM. 억제 구성요소는 미검증 · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "part-extents",
      "title": "부품 외형 크기",
      "category": "부품",
      "summary": "부품 좌표계 기준 경계 상자 크기를 mm로 표시합니다.",
      "compatibility": "2021 API 확인",
      "review": "RangeBox 값을 Inventor 내부 길이 단위인 cm에서 mm로 변환합니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "외접 치수 박스 mm",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 API · PartComponentDefinition_RangeBox",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/PartComponentDefinition_RangeBox.htm"
        },
        {
          "label": "Autodesk Inventor 2021 API · UnitsOfMeasure_ConvertUnits",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/UnitsOfMeasure_ConvertUnits.htm"
        }
      ],
      "code": "rules/part-extents.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 40 × 30 × 20 mm 형상의 새 부품 · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "part-number-audit",
      "title": "품번과 파일명 비교",
      "category": "문서·환경",
      "summary": "저장된 문서의 품번과 파일 기본 이름이 같은지 확인합니다.",
      "compatibility": "2021 API 확인",
      "review": "Design Tracking Properties의 내장 Part Number 속성을 ID로 조회합니다.",
      "risk": "low",
      "impact": "문서 값을 조회하여 iLogic 로그에 표시합니다. 파일을 저장하거나 전송하지 않습니다.",
      "license": "0BSD · 한국어 독자 구현",
      "keywords": "iProperty 부품 번호",
      "sources": [
        {
          "label": "Autodesk Inventor 2021 API · PropertySet_ItemByPropId",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/PropertySet_ItemByPropId.htm"
        },
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · MatchPartNumberWithFilename.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/MatchPartNumberWithFilename.iLogicVb",
          "note": "원문은 도면 품번을 기록할 수 있음"
        }
      ],
      "code": "rules/part-number-audit.iLogicVb",
      "notice": "licenses/0BSD.txt",
      "runtime": {
        "verified": true,
        "detail": "Inventor 2021 실행 확인 · 임시로 저장한 TestBox 부품 · 반환값 0, 저장 대기 상태 변화 없음"
      }
    },
    {
      "id": "add-drawing-dimensions",
      "title": "도면 치수 자동 배치",
      "category": "도면",
      "summary": "이름을 지정한 모델 형상이나 도면 형상을 참조해 치수를 생성합니다.",
      "compatibility": "2021 API 확인",
      "review": "2021용 도면 스니펫과 형상 지정 절차 확인. 예제 이름·도면 뷰·방향과 치수의 제작 의도를 확인해야 합니다.",
      "risk": "medium",
      "impact": "제작 도면에 신규 치수를 추가합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "자동 치수 선택한 뷰 외형 구멍",
      "sources": [
        {
          "label": "Clint Brown · 모음 21",
          "url": "https://clintbrown.co.uk/2020/04/18/placing-dimensions-ilogic-2021/"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        },
        {
          "label": "Autodesk Community · 도면 치수 생성 예제",
          "url": "https://forums.autodesk.com/t5/inventor-programming-forum/ilogic-create-dimension-in-drawing/td-p/6762830"
        }
      ]
    },
    {
      "id": "arrange-dimensions",
      "title": "치수 중앙 배치와 정렬",
      "category": "도면",
      "summary": "활성 시트 또는 선택한 뷰에서 치수 문자와 간격을 정리하는 후보를 모았습니다.",
      "compatibility": "조건부",
      "review": "Clint 원문과 Dennis 변형 2개를 대조했습니다. 원문에 UI 명령 호출이 있으며, Dennis 파일 중 하나는 치수 변수명 불일치가 보입니다.",
      "risk": "medium",
      "impact": "치수 위치와 선택 상태를 바꿉니다. 자동 정렬 후 겹침을 검토해야 합니다.",
      "license": "혼합 · Clint/포럼 미확인, Dennis 저장소 MIT(출처 혼재로 링크만), Tom 허가 미확인",
      "keywords": "centering arrange 치수 자동 정렬",
      "sources": [
        {
          "label": "Clint Brown · 모음 16",
          "url": "https://clintbrown.co.uk/2020/07/11/ilogic-centre-arrange-dimensions/"
        },
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · Arrange Dimensions.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/Arrange%20Dimensions.iLogicVb"
        },
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · ArrangeDimensions.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/ArrangeDimensions.iLogicVb"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · DRAWINGS/Arrange Dimensions.vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/DRAWINGS/Arrange%20Dimensions.vb",
          "note": "README는 2025 기준"
        },
        {
          "label": "Autodesk Community · 선택한 뷰의 치수 정렬",
          "url": "https://forums.autodesk.com/t5/inventor-programming-forum/ilogic-center-and-arrange-dimensions-doubt/m-p/13659141/highlight/true"
        }
      ]
    },
    {
      "id": "dimension-changes",
      "title": "도면 열기 시 변경 치수 확인",
      "category": "도면",
      "summary": "이전에 기록한 치수와 새 값을 비교하는 도면 검토 방식입니다.",
      "compatibility": "조건부",
      "review": "활성 시트의 DrawingDimensions와 파일 대화상자를 사용하는 원문입니다. 비교 데이터와 이벤트 설정이 필요합니다.",
      "risk": "high",
      "impact": "열기 이벤트에서 실행될 수 있고 치수 기록 파일과 도면 상태에 영향을 줄 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 03",
          "url": "https://clintbrown.co.uk/2020/05/26/show-changed-dimensions-when-opening-drawings/"
        }
      ]
    },
    {
      "id": "dim-precision",
      "title": "치수 표시 정밀도",
      "category": "도면",
      "summary": "도면 치수의 소수점 표시 정밀도를 설정하는 예제입니다.",
      "compatibility": "조건부",
      "review": "DrawingDimensions 순회 코드 확인. 치수 종류와 대상 범위에 따라 표시 결과를 검토해야 합니다.",
      "risk": "medium",
      "impact": "도면 표기를 변경합니다. 제조 허용오차 자체는 별도로 판단해야 합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 17",
          "url": "https://clintbrown.co.uk/2020/07/04/setting-dimension-precision-with-ilogic/"
        }
      ]
    },
    {
      "id": "launch-drawing",
      "title": "모델에서 연결 도면 열기",
      "category": "도면",
      "summary": "모델을 기준으로 연결된 도면을 엽니다.",
      "compatibility": "조건부",
      "review": "원문 코드의 모델·도면 파일 경로 가정을 확인해야 합니다.",
      "risk": "medium",
      "impact": "연결 도면을 엽니다. 동일한 파일명이나 다른 폴더의 파일에 주의가 필요합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 01",
          "url": "https://clintbrown.co.uk/2020/10/21/ilogic-quick-tip-launch-drawing-from-model/"
        }
      ]
    },
    {
      "id": "occurrence-filter",
      "title": "도면에서 구성요소 선택 필터",
      "category": "도면",
      "summary": "도면 뷰에 나온 조립 구성요소를 선택하는 예제입니다.",
      "compatibility": "조건부",
      "review": "도면 문맥의 선택 API를 사용합니다. 조립품 참조와 UI 입력이 필요합니다.",
      "risk": "low",
      "impact": "원문의 주 기능은 선택 필터입니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 02",
          "url": "https://clintbrown.co.uk/2020/10/03/ilogic-occurrence-selection-filter-in-drawings/"
        }
      ]
    },
    {
      "id": "mirror-part-drawing",
      "title": "부품과 도면 대칭 복제",
      "category": "도면",
      "summary": "대칭 부품과 그 도면을 함께 생성하는 원문 사례입니다.",
      "compatibility": "조건부",
      "review": "원문에 SaveAs가 포함됩니다. 템플릿, 참조 교체 및 대상 파일 규칙이 필요합니다.",
      "risk": "high",
      "impact": "새 파일과 참조를 만들거나 기존 파일에 영향을 줄 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 04",
          "url": "https://clintbrown.co.uk/2019/08/31/mirror-part-and-drawing-with-ilogic/"
        }
      ]
    },
    {
      "id": "drawing-reps-style",
      "title": "도면 뷰 표현과 스타일 변경",
      "category": "도면",
      "summary": "뷰의 표현 또는 표시 스타일을 변경합니다.",
      "compatibility": "조건부",
      "review": "2021 이전 원문입니다. 대상 표현 이름과 뷰 유형을 문서별로 확인해야 합니다.",
      "risk": "medium",
      "impact": "뷰에 나타나는 형상과 표시 스타일에 영향을 줍니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 05",
          "url": "https://clintbrown.co.uk/2019/07/06/control-drawing-view-reps-style-with-ilogic/"
        }
      ]
    },
    {
      "id": "drawing-notes",
      "title": "도면 주석 자동 작성",
      "category": "도면",
      "summary": "도면의 주석을 규칙으로 입력하는 예제입니다.",
      "compatibility": "조건부",
      "review": "원문에 활성 시트와 도면 주석 예제가 있습니다. 회사 양식·텍스트를 맞춰야 합니다.",
      "risk": "medium",
      "impact": "제작·검사 지시를 변경할 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 06",
          "url": "https://clintbrown.co.uk/2019/04/20/drawing_notes_ilogic/"
        }
      ]
    },
    {
      "id": "automatic-drawings",
      "title": "부품·조립품에서 도면 자동 생성",
      "category": "도면",
      "summary": "템플릿에서 도면을 만들고 모델 참조를 연결합니다.",
      "compatibility": "조건부",
      "review": "작성자가 2019·2020에서 준비한 사례입니다. FAQ에 외부 규칙, 템플릿과 Opened 매개변수 조건이 나옵니다.",
      "risk": "high",
      "impact": "도면 생성 및 참조 교체를 수행하며 원문 구성에는 열기 이벤트가 포함됩니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 07",
          "url": "https://clintbrown.co.uk/2018/10/07/automatic-drawings-with-ilogic/"
        },
        {
          "label": "Clint Brown · 모음 08",
          "url": "https://clintbrown.co.uk/2019/07/16/auto-drawing-faq-additional-explanation/",
          "note": "동일 작업의 설정 FAQ"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        }
      ]
    },
    {
      "id": "file-dialog",
      "title": "파일 열기 대화상자",
      "category": "문서·환경",
      "summary": "Inventor 파일 선택 창을 표시하고 선택 값을 조회하는 예제입니다.",
      "compatibility": "2021 API 확인",
      "review": "Inventor FileDialog의 2021 API를 확인했습니다. 취소 결과를 호출 쪽에서 처리해야 합니다.",
      "risk": "low",
      "impact": "대화상자에서 경로 선택을 받습니다. 선택 이후의 처리는 호출 코드에 따릅니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 09",
          "url": "https://clintbrown.co.uk/2020/12/05/ilogic-quick-tip-file-open-dialogue/"
        },
        {
          "label": "Autodesk Inventor 2021 API · FileDialog",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/FileDialog.htm"
        }
      ]
    },
    {
      "id": "forge",
      "title": "클라우드 Inventor 자동화 사례",
      "category": "교육·자료",
      "summary": "서버 측 Inventor 자동화의 적용 사례를 설명합니다.",
      "compatibility": "참고 자료",
      "review": "웹 글의 실행 환경은 클라우드입니다. 데스크톱 iLogic 규칙 검증 범위에 해당하지 않습니다.",
      "risk": "info",
      "impact": "클라우드 사용에는 계정과 설계 데이터 처리 범위 확인이 필요합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 11",
          "url": "https://clintbrown.co.uk/2020/10/17/running-inventor-in-the-cloud/"
        }
      ]
    },
    {
      "id": "flat-pattern-dxf",
      "title": "판금 전개도 DXF 내보내기",
      "category": "내보내기",
      "summary": "여러 전개도를 한 DXF로 모으는 방식과 부품별 전개도 출력을 비교합니다.",
      "compatibility": "조건부",
      "review": "Clint 원문에는 DXF 내보내기가 있습니다. Pineapple FlatOut은 ModelStates를 사용하므로 2021용 수정이 필요합니다.",
      "risk": "high",
      "impact": "DXF 파일과 전개 형상을 만들 수 있으므로 출력 경로·판금 상태를 확인해야 합니다.",
      "license": "혼합 · Clint 허가 미확인, Pineapple MIT",
      "keywords": "flat pattern sheet metal 전개",
      "sources": [
        {
          "label": "Clint Brown · 모음 13",
          "url": "https://clintbrown.co.uk/2020/09/05/ilogic-export-all-flat-patterns-to-one-dxf/"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · FlatOut.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/FlatOut.iLogicVb"
        },
        {
          "label": "Autodesk API · Model States 도입 버전",
          "url": "https://help.autodesk.com/cloudhelp/2027/ENU/Inventor-API/files/ModelStates_Overview.htm"
        }
      ]
    },
    {
      "id": "rotate-section",
      "title": "단면 뷰 회전",
      "category": "도면",
      "summary": "도면의 단면 뷰 방향을 바꾸는 방법입니다.",
      "compatibility": "조건부",
      "review": "2020 게스트 글의 코드 블록 확인. 참조 뷰, 회전 기준과 정렬 조건은 사전 확인이 필요합니다.",
      "risk": "medium",
      "impact": "단면의 방향과 기술 도면의 판독에 영향을 줍니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 14",
          "url": "https://clintbrown.co.uk/2020/08/08/ilogic-rotating-section-views-guest-post/"
        }
      ]
    },
    {
      "id": "parts-list-export",
      "title": "도면 부품표와 조립품 BOM 출력",
      "category": "내보내기",
      "summary": "도면 부품표의 서식 유지 출력과 조립 BOM 출력 사례를 모았습니다.",
      "compatibility": "조건부",
      "review": "Clint 예제에 Excel 저장이 있습니다. BOM 행과 도면 Parts List 행은 각 사례의 입력 자료에 맞춰야 합니다.",
      "risk": "high",
      "impact": "Excel 또는 파일 출력으로 품번과 수량을 외부 파일에 기록합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "Excel BOM XLSX 절단 리스트",
      "sources": [
        {
          "label": "Clint Brown · 모음 15",
          "url": "https://clintbrown.co.uk/2020/07/18/export-formatted-parts-list-with-ilogic/"
        },
        {
          "label": "Yacoben/InventorScripts · ExportBOM.vb",
          "url": "https://github.com/Yacoben/InventorScripts/blob/bb46569e134b0060d23f04c091b16fbc199bd6b7/ExportBOM.vb"
        },
        {
          "label": "Codered741/iLogic · BOM Export.txt",
          "url": "https://github.com/Codered741/iLogic/blob/ff46fcf56b88b60d254c5830648d2c646036922f/BOM%20Export.txt"
        }
      ]
    },
    {
      "id": "detail-views",
      "title": "상세 뷰 생성",
      "category": "도면",
      "summary": "선택한 모델·도면 형상의 확대 상세 뷰를 만듭니다.",
      "compatibility": "조건부",
      "review": "원문의 예제 블록을 확인했습니다. 원, 배율, 기준 뷰와 미리 준비한 형상이 필요합니다.",
      "risk": "medium",
      "impact": "도면 뷰와 표시 범위를 추가하거나 변경합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 18",
          "url": "https://clintbrown.co.uk/2020/06/06/automating-detail-views-with-ilogic/"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        }
      ]
    },
    {
      "id": "view-chopper",
      "title": "도면 뷰 일괄 정리",
      "category": "도면",
      "summary": "도면에서 조건에 맞는 뷰를 정리하는 원문 예제입니다.",
      "compatibility": "조건부",
      "review": "활성 시트에서 뷰를 다루는 코드입니다. 기준 뷰 및 종속 뷰 조건을 확인해야 합니다.",
      "risk": "high",
      "impact": "기존 뷰와 종속 주석의 삭제 또는 변경 가능성이 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 19",
          "url": "https://clintbrown.co.uk/2020/05/30/ilogic-view-chopper/"
        }
      ]
    },
    {
      "id": "time-sheet",
      "title": "설계 작업 시간 기록 사례",
      "category": "교육·자료",
      "summary": "Inventor 작업 시간을 기록하는 사례입니다.",
      "compatibility": "참고 자료",
      "review": "글은 열렸으나 모음의 이 항목에서 재배포 가능한 독립 규칙을 확인하지 못했습니다.",
      "risk": "info",
      "impact": "입력·출력 기록에 프로젝트 정보가 포함될 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 20",
          "url": "https://clintbrown.co.uk/2020/05/02/time-sheet-helper-for-autodesk-inventor/"
        }
      ]
    },
    {
      "id": "print-drawings",
      "title": "도면 인쇄 작업",
      "category": "내보내기",
      "summary": "프린터와 인쇄 조건을 지정해 반복 작업을 줄입니다.",
      "compatibility": "조건부",
      "review": "Clint 원문에 SubmitPrint 호출이 있습니다. Tom 저장소는 2025 사용 예가 기준입니다.",
      "risk": "high",
      "impact": "실제 프린터로 문서를 보내거나 인쇄물을 생성합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 22",
          "url": "https://clintbrown.co.uk/2019/11/30/ilogic-print/"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · DRAWINGS/Print Setup.vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/DRAWINGS/Print%20Setup.vb"
        }
      ]
    },
    {
      "id": "dwg-or-idw",
      "title": "Inventor DWG와 IDW 선택",
      "category": "교육·자료",
      "summary": "도면 파일 형식 차이를 검토할 때 참고하는 자료입니다.",
      "compatibility": "참고 자료",
      "review": "파일 형식 소개 글입니다.",
      "risk": "info",
      "impact": "실행형 규칙이 포함되지 않습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "파일 확장자",
      "sources": [
        {
          "label": "Clint Brown · 모음 23",
          "url": "https://clintbrown.co.uk/2019/01/26/dwgvidw/"
        }
      ]
    },
    {
      "id": "title-block",
      "title": "도면 표제란 갱신",
      "category": "도면",
      "summary": "모델·도면의 속성을 표제란에 반영하는 예제입니다.",
      "compatibility": "조건부",
      "review": "Clint와 mattjlt 예제의 대상 표제란과 프롬프트 정의를 맞춰야 합니다.",
      "risk": "medium",
      "impact": "도면의 번호·설명·표제란 기록을 변경합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 24",
          "url": "https://clintbrown.co.uk/2019/02/02/ilogic-title-block/"
        },
        {
          "label": "mattjlt/Inventor-Code-Library · Scripts/DRG_Titleblock_Update.iLogicVb",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/blob/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c/Scripts/DRG_Titleblock_Update.iLogicVb"
        }
      ]
    },
    {
      "id": "copy-properties",
      "title": "모델 iProperty 복사 설정",
      "category": "문서·환경",
      "summary": "모델 속성을 도면에 복사하는 Inventor 2020.1의 개선 사항입니다.",
      "compatibility": "참고 자료",
      "review": "버전 기능 설명입니다. 해당 설정과 템플릿을 확인할 수 있습니다.",
      "risk": "info",
      "impact": "설정 변경을 적용하면 문서에 복사되는 값이 달라질 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "Clint Brown · 모음 25",
          "url": "https://clintbrown.co.uk/2019/08/03/inventor-2020-1-copy-properties-update/"
        }
      ]
    },
    {
      "id": "view-scale-edit",
      "title": "도면 뷰 축척 변경",
      "category": "도면",
      "summary": "선택한 뷰 또는 활성 시트 모든 뷰의 축척을 변경합니다.",
      "compatibility": "2021 API 확인",
      "review": "InventorCode의 ScaleString 속성, 트랜잭션 및 선택 분기를 확인했습니다. 사용자 입력의 일부 실패는 원문에서 무시됩니다.",
      "risk": "medium",
      "impact": "도면 뷰의 축척을 변경합니다. 선택이 비어 있으면 시트 전체에 적용됩니다.",
      "license": "MIT · 인용한 저장소의 LICENSE 기준",
      "keywords": "배율 scale",
      "sources": [
        {
          "label": "InventorCode/iLogicRules · rules/drawings/change-view-scales.vb",
          "url": "https://github.com/InventorCode/iLogicRules/blob/d56fdf253c685e109959f2d0c114d785ad3862ae/rules/drawings/change-view-scales.vb"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · ViewScale_12.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/ViewScale_12.iLogicVb",
          "note": "별도 고정 축척 예제는 생성일도 바꿈"
        },
        {
          "label": "Autodesk Inventor 2021 API · DrawingView.ScaleString",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-API/files/DrawingView_ScaleString.htm"
        }
      ],
      "code": "rules/change-view-scales.iLogicVb",
      "notice": "licenses/InventorCode-MIT.txt"
    },
    {
      "id": "view-label",
      "title": "도면 뷰 이름 표시",
      "category": "도면",
      "summary": "활성 시트에서 뷰 표시 이름을 방향별로 맞추는 예제입니다.",
      "compatibility": "조건부",
      "review": "선택이 있으면 선택한 뷰를, 없으면 전체를 처리하는 분기를 확인했습니다. 사용자 정의 뷰에는 이름 입력이 필요할 수 있습니다.",
      "risk": "medium",
      "impact": "도면의 뷰 라벨을 변경합니다.",
      "license": "혼합 · InventorCode MIT, mattjlt 허가 미확인",
      "keywords": "",
      "sources": [
        {
          "label": "InventorCode/iLogicRules · rules/drawings/auto-view-label.vb",
          "url": "https://github.com/InventorCode/iLogicRules/blob/d56fdf253c685e109959f2d0c114d785ad3862ae/rules/drawings/auto-view-label.vb"
        },
        {
          "label": "mattjlt/Inventor-Code-Library · Scripts/DRG_Change All View Labels.iLogicVb",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/blob/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c/Scripts/DRG_Change%20All%20View%20Labels.iLogicVb"
        }
      ]
    },
    {
      "id": "center-marks",
      "title": "중심선과 중심 마크",
      "category": "도면",
      "summary": "구멍 등 원형 형상에 자동 중심 표시를 적용하는 후보입니다.",
      "compatibility": "조건부",
      "review": "Tom 파일의 Get/SetAutomatedCenterlineSettings를 확인했습니다. 저장소 설명은 2025 기준입니다.",
      "risk": "medium",
      "impact": "시트의 여러 뷰에 중심선을 적용할 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · DRAWINGS/Auto Center Marks.vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/DRAWINGS/Auto%20Center%20Marks.vb"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        }
      ]
    },
    {
      "id": "model-state-update",
      "title": "Model State와 연동 도면 갱신",
      "category": "조립품",
      "summary": "모델 상태를 전환하며 참조 모델을 갱신하는 규칙입니다.",
      "compatibility": "수정 필요",
      "review": "ModelState, ModelStates는 2022부터 제공됩니다. 2021 작업에서는 별도의 LOD, iPart 또는 iAssembly 설계가 필요합니다.",
      "risk": "high",
      "impact": "상태 전환과 모델 파일 저장이 포함됩니다.",
      "license": "MIT · 인용한 저장소의 LICENSE 기준",
      "keywords": "LOD ModelState 모델 상태",
      "sources": [
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · ModelStateUpdate.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/ModelStateUpdate.iLogicVb"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · MSDrawingUpdate.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/MSDrawingUpdate.iLogicVb"
        },
        {
          "label": "Autodesk API · Model States 도입 버전",
          "url": "https://help.autodesk.com/cloudhelp/2027/ENU/Inventor-API/files/ModelStates_Overview.htm"
        }
      ]
    },
    {
      "id": "vault-checkout",
      "title": "Vault 파일 검색과 체크아웃",
      "category": "Vault·연동",
      "summary": "Vault 클라이언트에서 파일을 조회하거나 잠금 상태를 변경하는 샘플입니다.",
      "compatibility": "수정 필요",
      "review": "기본 브랜치는 2023.3입니다. 2023용 Vault DLL 사용 예를 확인했으며 2021 조합은 별도 검증이 필요합니다.",
      "risk": "high",
      "impact": "서버 권한으로 파일 조회, 체크아웃 또는 체크인을 수행할 수 있습니다.",
      "license": "MIT · 인용한 저장소의 LICENSE 기준",
      "keywords": "PDM 체크인",
      "sources": [
        {
          "label": "koechlm/iLogic-Vault · Solution Output/x64/Debug/2023/Sample Rules iLogic-Vault/iLogicVault_CheckOut.iLogicVb",
          "url": "https://github.com/koechlm/iLogic-Vault/blob/895d9a4e5098064a61ea06f7e9d24a2b6fb7f46c/Solution%20Output/x64/Debug/2023/Sample%20Rules%20iLogic-Vault/iLogicVault_CheckOut.iLogicVb"
        },
        {
          "label": "koechlm/iLogic-Vault",
          "url": "https://github.com/koechlm/iLogic-Vault/tree/895d9a4e5098064a61ea06f7e9d24a2b6fb7f46c"
        }
      ]
    },
    {
      "id": "pdf-export",
      "title": "도면 PDF와 DWG 일괄 출력",
      "category": "내보내기",
      "summary": "활성 도면과 연관 파일의 PDF·DWG 출력 예제를 모았습니다.",
      "compatibility": "조건부",
      "review": "mattjlt와 Codered741의 형식별 소스가 있습니다. TranslatorAddIn, 경로, 덮어쓰기 동작이 버전과 환경에 의존합니다.",
      "risk": "high",
      "impact": "여러 도면을 지정 폴더에 저장하고 일부 변형은 메일 전송이나 외부 저장소를 사용합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "PDF DWG DXF batch 변환",
      "sources": [
        {
          "label": "mattjlt/Inventor-Code-Library · Scripts/DRG_Export_PDF + DXF.iLogicVB",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/blob/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c/Scripts/DRG_Export_PDF%20%2B%20DXF.iLogicVB"
        },
        {
          "label": "Codered741/iLogic · Batch Export Drawing DWG.iLogicVB",
          "url": "https://github.com/Codered741/iLogic/blob/ff46fcf56b88b60d254c5830648d2c646036922f/Batch%20Export%20Drawing%20DWG.iLogicVB"
        },
        {
          "label": "Yacoben/InventorScripts · ExportDrawingsToPDF.vb",
          "url": "https://github.com/Yacoben/InventorScripts/blob/bb46569e134b0060d23f04c091b16fbc199bd6b7/ExportDrawingsToPDF.vb"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · BATCH EXPORTING/PDF Export (All in Assy).vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/BATCH%20EXPORTING/PDF%20Export%20(All%20in%20Assy).vb"
        }
      ]
    },
    {
      "id": "step-export",
      "title": "조립품 부품 STEP 내보내기",
      "category": "내보내기",
      "summary": "조립품에서 참조한 부품을 STEP으로 저장하는 후보입니다.",
      "compatibility": "조건부",
      "review": "Tom 저장소는 2025를 안내합니다. STEP 변환기 옵션과 경로·같은 이름 파일 방침을 점검해야 합니다.",
      "risk": "high",
      "impact": "고유 파일명이나 저장 경로를 잘못 지정하면 기존 파일에 영향을 줄 수 있습니다.",
      "license": "혼합 · Tom 허가 미확인, Dennis 저장소 MIT",
      "keywords": "",
      "sources": [
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · BATCH EXPORTING/STEP Export (All Parts in Assy).vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/BATCH%20EXPORTING/STEP%20Export%20(All%20Parts%20in%20Assy).vb"
        },
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · IlogicSAPSaveAsStep.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/IlogicSAPSaveAsStep.iLogicVb",
          "note": "SAP 작업 흐름 이름"
        }
      ]
    },
    {
      "id": "volume-writeback",
      "title": "질량·체적의 사용자 속성 기록",
      "category": "부품",
      "summary": "부품 또는 조립품의 물성치를 iProperties에 입력하는 후보입니다.",
      "compatibility": "수정 필요",
      "review": "Dennis 예제의 단위 표기와 문자열 결합 형태를 확인했습니다. VB.NET 문법과 Inventor 내부 단위의 명시적 수정이 필요합니다.",
      "risk": "medium",
      "impact": "기존 사용자 속성의 값을 바꿀 수 있습니다.",
      "license": "혼합 · Dennis와 Pineapple MIT, mattjlt 허가 미확인",
      "keywords": "",
      "sources": [
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · GetVolume.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/GetVolume.iLogicVb"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection · Mass.iLogicVb",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/blob/dd4796e3e600a35e729b8c32393eca1665def4f8/Mass.iLogicVb"
        },
        {
          "label": "mattjlt/Inventor-Code-Library · Snippets/DRG_Update Mass.iLogicVB",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/blob/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c/Snippets/DRG_Update%20Mass.iLogicVB"
        }
      ]
    },
    {
      "id": "constraint-repair",
      "title": "오류 구속조건 삭제 후보",
      "category": "조립품",
      "summary": "조립 오류가 표시된 구속조건을 선별해 삭제하는 규칙 사례입니다.",
      "compatibility": "조건부",
      "review": "Dennis 및 Tom 변형은 서로 유사한 목적입니다. 오류·억제·참조 누락을 구분하는 조건 검증이 필요합니다.",
      "risk": "high",
      "impact": "구속조건이 삭제되면 조립 자유도와 배치 상태가 달라질 수 있습니다.",
      "license": "혼합 · Dennis MIT, Tom 허가 미확인",
      "keywords": "",
      "sources": [
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets · DeleteSickConstraints.iLogicVb",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/blob/3253af7a81bc4b116654b354e2c4ebfa232e0a91/DeleteSickConstraints.iLogicVb"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · ASSEMBLIES/Delete Sick Restraints.vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/ASSEMBLIES/Delete%20Sick%20Restraints.vb"
        }
      ]
    },
    {
      "id": "work-feature-hide",
      "title": "작업 평면·축·점 표시 전환",
      "category": "조립품",
      "summary": "작업 형상 가시성을 바꾸는 개별·일괄 규칙 후보입니다.",
      "compatibility": "조건부",
      "review": "대상 문서 유형과 참조 부품을 수정하는 범위를 먼저 확인해야 합니다.",
      "risk": "medium",
      "impact": "문서 또는 조립품에서 형상 가시성을 변경할 수 있습니다.",
      "license": "혼합 · InventorCode MIT, 타 저장소 허가 미확인",
      "keywords": "",
      "sources": [
        {
          "label": "InventorCode/iLogicRules · rules/assemblies/toggle-origin-visibility.vb",
          "url": "https://github.com/InventorCode/iLogicRules/blob/d56fdf253c685e109959f2d0c114d785ad3862ae/rules/assemblies/toggle-origin-visibility.vb"
        },
        {
          "label": "mattjlt/Inventor-Code-Library · Scripts/IPT_HideAllWorkFeatures.iLogicVb",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/blob/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c/Scripts/IPT_HideAllWorkFeatures.iLogicVb"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code · ASSEMBLIES/Hide-show All Work Features.vb",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/blob/1ae0e13375295895b5d1a13b555942f0dfe645b2/ASSEMBLIES/Hide-show%20All%20Work%20Features.vb"
        }
      ]
    },
    {
      "id": "frame-profile",
      "title": "프로파일 스케치와 부재 생성",
      "category": "부품",
      "summary": "사용자 스케치·프로파일 생성 후보와 Frame Generator와의 적용 경계를 확인합니다.",
      "compatibility": "미확인",
      "review": "Yacoben의 VB 예제와 Codered741 구성 파일을 확인했습니다. 사내 형상 정의와 Inventor 2021 API 호환성은 미확인입니다.",
      "risk": "high",
      "impact": "부품 형상 또는 외부 설정에 영향을 줄 수 있고 후속 절단 가공 검토가 필요합니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "프레임 프로파일 절단 삽입",
      "sources": [
        {
          "label": "Yacoben/InventorScripts · CreateProfiles.vb",
          "url": "https://github.com/Yacoben/InventorScripts/blob/bb46569e134b0060d23f04c091b16fbc199bd6b7/CreateProfiles.vb"
        },
        {
          "label": "Codered741/iLogic · Frame Generator Config.txt",
          "url": "https://github.com/Codered741/iLogic/blob/ff46fcf56b88b60d254c5830648d2c646036922f/Frame%20Generator%20Config.txt"
        }
      ]
    },
    {
      "id": "balloon-report",
      "title": "풍선번호 조회와 편집",
      "category": "도면",
      "summary": "도면 풍선번호 목록을 출력하거나 연결 구성요소를 찾는 예제입니다.",
      "compatibility": "조건부",
      "review": "AlexFielder의 Autodesk 기여자 폴더와 원본 파일을 확인했습니다. 저장소의 Unlicense와 개별 코드 권리 범위는 별도로 확인해야 합니다.",
      "risk": "medium",
      "impact": "변형에 따라 풍선번호나 부품표를 수정할 수 있습니다.",
      "license": "Unlicense · 저장소 기준. 기여자별 권리 미확인",
      "keywords": "",
      "sources": [
        {
          "label": "AlexFielder/iLogic · Autodesk/Brian Ekins/Balloon Report.iLogicVb",
          "url": "https://github.com/AlexFielder/iLogic/blob/761f3b475af18ffec3687d5d420563c70bfd6428/Autodesk/Brian%20Ekins/Balloon%20Report.iLogicVb"
        },
        {
          "label": "AlexFielder/iLogic · Autodesk/Phillipe Leefsma/Find Component Occurrence from Balloon.iLogicVb",
          "url": "https://github.com/AlexFielder/iLogic/blob/761f3b475af18ffec3687d5d420563c70bfd6428/Autodesk/Phillipe%20Leefsma/Find%20Component%20Occurrence%20from%20Balloon.iLogicVb"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        }
      ]
    },
    {
      "id": "ilogic-dll",
      "title": "iLogic 외부 DLL과 개발 설정",
      "category": "교육·자료",
      "summary": "외부 업무 로직을 DLL에 분리하는 방법과 버전별 빌드 조건을 설명합니다.",
      "compatibility": "참고 자료",
      "review": "저장소의 문서형 튜토리얼입니다. DLL, .NET 버전, Inventor 버전의 일치가 필요합니다.",
      "risk": "info",
      "impact": "로드하는 DLL은 로컬에서 Inventor와 같은 권한으로 작동할 수 있습니다.",
      "license": "재배포 허가 미확인 · 원문 링크",
      "keywords": "",
      "sources": [
        {
          "label": "hjalte79/InventorAutomationWiki · DllForIlogic.md",
          "url": "https://github.com/hjalte79/InventorAutomationWiki/blob/c16de786070ffffead2398d79f78bff601f1e3ab/DllForIlogic.md"
        },
        {
          "label": "hjalte79/InventorAutomationWiki · DebugMultiVersions.md",
          "url": "https://github.com/hjalte79/InventorAutomationWiki/blob/c16de786070ffffead2398d79f78bff601f1e3ab/DebugMultiVersions.md"
        },
        {
          "label": "Autodesk Inventor 2021 iLogic 도움말",
          "url": "https://help.autodesk.com/cloudhelp/2021/ENU/Inventor-iLogic/files/GUID-EF53484C-D750-41F8-9AB1-032B73BB071F.htm"
        }
      ]
    }
  ],
  "groups": [
    {
      "title": "검토 기록",
      "links": [
        {
          "label": "저장소별 소스 스캔과 검토 범위",
          "url": "audit.html"
        }
      ]
    },
    {
      "title": "GitHub 소스 저장소",
      "links": [
        {
          "label": "InventorCode/iLogicRules",
          "url": "https://github.com/InventorCode/iLogicRules/tree/d56fdf253c685e109959f2d0c114d785ad3862ae",
          "note": "MIT"
        },
        {
          "label": "mattjlt/Inventor-Code-Library",
          "url": "https://github.com/mattjlt/Inventor-Code-Library/tree/560ae7a4cdcb955dc1f0dc62dce62e7184b08d1c",
          "note": "표시 없음"
        },
        {
          "label": "dennisVercauteren/Inventor-iLogic-Snippets",
          "url": "https://github.com/dennisVercauteren/Inventor-iLogic-Snippets/tree/3253af7a81bc4b116654b354e2c4ebfa232e0a91",
          "note": "MIT"
        },
        {
          "label": "AlexFielder/iLogic",
          "url": "https://github.com/AlexFielder/iLogic/tree/761f3b475af18ffec3687d5d420563c70bfd6428",
          "note": "Unlicense · 서드파티 폴더 별도 확인"
        },
        {
          "label": "TomMatthewman/Inventor-iLogic-Code",
          "url": "https://github.com/TomMatthewman/Inventor-iLogic-Code/tree/1ae0e13375295895b5d1a13b555942f0dfe645b2",
          "note": "표시 없음 · README 2025"
        },
        {
          "label": "hjalte79/InventorAutomationWiki",
          "url": "https://github.com/hjalte79/InventorAutomationWiki/tree/c16de786070ffffead2398d79f78bff601f1e3ab",
          "note": "표시 없음 · 문서 중심"
        },
        {
          "label": "Pineapple-RX93/IV-iLogic-Collection",
          "url": "https://github.com/Pineapple-RX93/IV-iLogic-Collection/tree/dd4796e3e600a35e729b8c32393eca1665def4f8",
          "note": "MIT"
        },
        {
          "label": "koechlm/iLogic-Vault",
          "url": "https://github.com/koechlm/iLogic-Vault/tree/895d9a4e5098064a61ea06f7e9d24a2b6fb7f46c",
          "note": "MIT · 기본 브랜치 2023.3"
        },
        {
          "label": "Yacoben/InventorScripts",
          "url": "https://github.com/Yacoben/InventorScripts/tree/bb46569e134b0060d23f04c091b16fbc199bd6b7",
          "note": "표시 없음"
        },
        {
          "label": "Codered741/iLogic",
          "url": "https://github.com/Codered741/iLogic/tree/ff46fcf56b88b60d254c5830648d2c646036922f",
          "note": "표시 없음"
        }
      ]
    },
    {
      "title": "전문 사이트와 Autodesk 자료",
      "links": [
        {
          "label": "Clint Brown · 도면 자동화 25개 링크",
          "url": "https://clintbrown.co.uk/2021/01/14/25-ilogic-routines-to-speed-up-drawing-creation/"
        },
        {
          "label": "Autodesk Community · iLogic 포럼",
          "url": "https://forums.autodesk.com/t5/inventor-programming-forum/bd-p/inventor-programming-ilogic-forum-en"
        },
        {
          "label": "Autodesk University · Inventor 2021 도면 자동화",
          "url": "https://www.autodesk.com/autodesk-university/class/Drawing-Automation-API-and-New-iLogic-Snippets-Inventor-2021-2020",
          "note": "치수·지시선·풍선번호 교육과 실습 자료"
        },
        {
          "label": "Autodesk Developer Blog",
          "url": "https://blog.autodesk.io/",
          "note": "개발자 자료 채널"
        },
        {
          "label": "CAD Automator · iLogic 학습 자료",
          "url": "https://cadautomator.com/blog/",
          "note": "최신 설명 중 2021 적용은 별도 확인"
        },
        {
          "label": "Inventor Trenches · 공개 아카이브",
          "url": "https://inventortrenches.blogspot.com/2011/02/?m=1"
        },
        {
          "label": "Code4Inventor · 예제와 자동화",
          "url": "https://c4i9x.blogspot.com/p/trang-chu.html"
        },
        {
          "label": "Hagerman · Inventor iLogic",
          "url": "https://blog.hagerman.com/topic/inventor-ilogic"
        },
        {
          "label": "인벤터 도입 도와드립니다 · 한국어 iLogic",
          "url": "https://inventordodo.tistory.com/"
        },
        {
          "label": "Autodesk 한국어 기술자료 · iLogic 설계·도면 자동화",
          "url": "https://www.autodesk.com/kr/support/technical/article/caas/sfdcarticles/sfdcarticles/KOR/Design-and-drawing-automation-with-Inventor-iLogic.html"
        }
      ]
    },
    {
      "title": "Clint Brown 도면 자동화 모음",
      "links": [
        {
          "label": "1. 모델에서 도면 열기",
          "url": "https://clintbrown.co.uk/2020/10/21/ilogic-quick-tip-launch-drawing-from-model/"
        },
        {
          "label": "2. 구성요소 선택",
          "url": "https://clintbrown.co.uk/2020/10/03/ilogic-occurrence-selection-filter-in-drawings/"
        },
        {
          "label": "3. 변경 치수 확인",
          "url": "https://clintbrown.co.uk/2020/05/26/show-changed-dimensions-when-opening-drawings/"
        },
        {
          "label": "4. 대칭 부품과 도면",
          "url": "https://clintbrown.co.uk/2019/08/31/mirror-part-and-drawing-with-ilogic/"
        },
        {
          "label": "5. 뷰 표현과 스타일",
          "url": "https://clintbrown.co.uk/2019/07/06/control-drawing-view-reps-style-with-ilogic/"
        },
        {
          "label": "6. 주석 자동화",
          "url": "https://clintbrown.co.uk/2019/04/20/drawing_notes_ilogic/"
        },
        {
          "label": "7. 자동 도면",
          "url": "https://clintbrown.co.uk/2018/10/07/automatic-drawings-with-ilogic/"
        },
        {
          "label": "8. 자동 도면 FAQ",
          "url": "https://clintbrown.co.uk/2019/07/16/auto-drawing-faq-additional-explanation/"
        },
        {
          "label": "9. 파일 열기 창",
          "url": "https://clintbrown.co.uk/2020/12/05/ilogic-quick-tip-file-open-dialogue/"
        },
        {
          "label": "10. 참조 끊긴 치수",
          "url": "https://clintbrown.co.uk/2020/10/28/ilogic-quick-tip-delete-sick-dimensions/"
        },
        {
          "label": "11. 클라우드 자동화 사례",
          "url": "https://clintbrown.co.uk/2020/10/17/running-inventor-in-the-cloud/"
        },
        {
          "label": "12. 수동 값 치수",
          "url": "https://clintbrown.co.uk/2020/10/10/ilogic-show-overridden-dimensions/"
        },
        {
          "label": "13. 판금 DXF",
          "url": "https://clintbrown.co.uk/2020/09/05/ilogic-export-all-flat-patterns-to-one-dxf/"
        },
        {
          "label": "14. 단면 뷰 방향",
          "url": "https://clintbrown.co.uk/2020/08/08/ilogic-rotating-section-views-guest-post/"
        },
        {
          "label": "15. 부품표 출력",
          "url": "https://clintbrown.co.uk/2020/07/18/export-formatted-parts-list-with-ilogic/"
        },
        {
          "label": "16. 치수 정렬",
          "url": "https://clintbrown.co.uk/2020/07/11/ilogic-centre-arrange-dimensions/"
        },
        {
          "label": "17. 치수 정밀도",
          "url": "https://clintbrown.co.uk/2020/07/04/setting-dimension-precision-with-ilogic/"
        },
        {
          "label": "18. 상세 뷰",
          "url": "https://clintbrown.co.uk/2020/06/06/automating-detail-views-with-ilogic/"
        },
        {
          "label": "19. 뷰 정리",
          "url": "https://clintbrown.co.uk/2020/05/30/ilogic-view-chopper/"
        },
        {
          "label": "20. 작업 시간 기록",
          "url": "https://clintbrown.co.uk/2020/05/02/time-sheet-helper-for-autodesk-inventor/"
        },
        {
          "label": "21. Inventor 2021 치수 배치",
          "url": "https://clintbrown.co.uk/2020/04/18/placing-dimensions-ilogic-2021/"
        },
        {
          "label": "22. 인쇄",
          "url": "https://clintbrown.co.uk/2019/11/30/ilogic-print/"
        },
        {
          "label": "23. DWG와 IDW 비교",
          "url": "https://clintbrown.co.uk/2019/01/26/dwgvidw/"
        },
        {
          "label": "24. 표제란 갱신",
          "url": "https://clintbrown.co.uk/2019/02/02/ilogic-title-block/"
        },
        {
          "label": "25. 속성 복사 설정",
          "url": "https://clintbrown.co.uk/2019/08/03/inventor-2020-1-copy-properties-update/"
        }
      ]
    },
    {
      "title": "X 및 추가 검색 채널",
      "links": [
        {
          "label": "X · Inventor iLogic 검색",
          "url": "https://x.com/search?q=Inventor%20iLogic&src=typed_query",
          "note": "게시물 본문 검증 제한"
        },
        {
          "label": "X · Clint Brown",
          "url": "https://x.com/ClintBrown3D",
          "note": "계정/본문 검증 제한"
        },
        {
          "label": "GitHub 공개 저장소 검색",
          "url": "https://github.com/search?q=Inventor+iLogic&type=repositories&s=stars&o=desc"
        },
        {
          "label": "YouTube 실행 사례 검색",
          "url": "https://www.youtube.com/results?search_query=Inventor+iLogic+automation+code",
          "note": "실기 검증 근거에 포함하지 않음"
        }
      ]
    }
  ]
};
