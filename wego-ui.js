/*!
 * wego-ui.js — 위고기프트(wegogift.com) UI 리프레시 스크립트
 * PC(/, /shop/*) 와 모바일(/m/*) 을 자동 판별해서 스타일을 덮어씁니다.
 * 원본 HTML/CSS 는 건드리지 않으며, 이 스크립트만 빼면 원래대로 돌아갑니다.
 *
 * 색/둥글기 등은 아래 THEME 값만 바꾸면 전체에 반영됩니다.
 */
(function () {
  'use strict';
  var VERSION = '2.2.2';
  if (window.__wegoUI === VERSION) return;
  /* 예전 버전이 페이지에 남아 먼저 실행됐다면 그 스타일을 걷어내고 이 버전으로 교체 */
  var oldStyle = document.getElementById('wego-ui-style');
  if (oldStyle && oldStyle.parentNode) oldStyle.parentNode.removeChild(oldStyle);
  window.__wegoUI = VERSION;

  var THEME = {
    navy: '#0a2c78',   // 브랜드 메인
    blue: '#2f6bff',   // 포인트
    ink: '#16181d',    // 본문 글자
    sub: '#6b7280',    // 보조 글자
    line: '#e8ebf0',   // 구분선
    bg: '#f5f7fa',     // 옅은 배경
    accent: '#ffb800', // 강조(옐로)
    radius: '14px',
    promoOrder: true,  // 상품페이지 주문 영역을 판촉물 주문 흐름(수량→날짜→옵션)으로 표시
    configUrl: '',     // 운영진이 관리자에서 고치는 설정 글 주소 (비워두면 아래 기본값 사용)
    chat: true,        // 채널톡 채팅 상담 (false 면 끔)
    callBlock: true,   // PC 상단 좌측 전화번호를 움직이는 블록으로 표시
    dynamic: true,     // 그라데이션·스크롤 등장·따라다니는 구매바 등 움직임 레이어
    webfont: true      // Pretendard 웹폰트 사용 (false 면 시스템 폰트)
  };

  var doc = document, root = doc.documentElement;
  var path = location.pathname;
  var isMobile = /^\/m(\/|$)/.test(path);
  var page = 'etc';
  if (/\/view\.php$/.test(path)) page = 'view';
  else if (/\/(list|listmall|brandlist|planlist|search|goods_hall)\.php$/.test(path)) page = 'list';
  else if (/^\/(m\/?)?(index\.php)?$/.test(path)) page = 'home';

  root.className += ' wg ' + (isMobile ? 'wg-m' : 'wg-pc') + ' wg-' + page;

  /* ------------------------------------------------------------------ 공통 */
  var FONT_SKIP = ':not(.ionicons):not(.fa):not([class*="ion-"]):not([class*="fa-"])';
  var common = [
    ':root{--wg-navy:' + THEME.navy + ';--wg-blue:' + THEME.blue + ';--wg-ink:' + THEME.ink + ';--wg-sub:' + THEME.sub +
      ';--wg-line:' + THEME.line + ';--wg-bg:' + THEME.bg + ';--wg-r:' + THEME.radius +
      ';--wg-font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","맑은 고딕",sans-serif' +
      ';--wg-shadow:0 12px 32px rgba(16,24,40,.12)}',
    'html.wg body,html.wg h1,html.wg h2,html.wg h3,html.wg h4,html.wg th,html.wg td,html.wg dt,html.wg dd,html.wg p,html.wg li,' +
      'html.wg a' + FONT_SKIP + ',html.wg span' + FONT_SKIP + ',html.wg input' + FONT_SKIP + ',html.wg button' + FONT_SKIP +
      ',html.wg select,html.wg textarea{font-family:var(--wg-font)}',
    'html.wg body{color:var(--wg-ink);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    'html.wg ::selection{background:var(--wg-navy);color:#fff}',
    'html.wg a,html.wg button,html.wg select,html.wg input{-webkit-tap-highlight-color:transparent}',
    'html.wg select,html.wg input[type=text],html.wg input[type=number],html.wg input[type=password],html.wg textarea{transition:border-color .15s,box-shadow .15s}',
    'html.wg select:focus,html.wg input[type=text]:focus,html.wg input[type=number]:focus,html.wg textarea:focus{outline:0;border-color:var(--wg-navy);box-shadow:0 0 0 3px rgba(10,44,120,.12)}',
    /* 버튼 공통 */
    'html.wg .btn_small,html.wg .btn_lsmall,html.wg .btn_medium,html.wg .btn_large{border-radius:8px;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s}',
    'html.wg .wset{background:var(--wg-navy);border-color:var(--wg-navy)}',
    'html.wg .wset:hover{background:#082462;border-color:#082462;box-shadow:0 8px 20px rgba(10,44,120,.28)}',
    'html.wg .vi_btn1{background:#fff;border-color:var(--wg-navy);color:var(--wg-navy)!important}',
    'html.wg .vi_btn1:hover{background:#f0f4ff;border-color:var(--wg-navy);color:var(--wg-navy)!important}',
    'html.wg .vi_btn2{background:#eef3ff;border-color:#eef3ff;color:var(--wg-navy)!important}',
    'html.wg .vi_btn2:hover{background:#e0e9ff;border-color:#e0e9ff;color:var(--wg-navy)!important}',
    'html.wg .vi_btn .grey,html.wg .sp_btn .grey{background:#f1f3f6;border-color:#f1f3f6;color:#374151!important}',
    'html.wg .vi_btn .grey:hover,html.wg .sp_btn .grey:hover{background:#e5e8ee;border-color:#e5e8ee;color:#111!important}',
    'html.wg .bx-white{border-color:#d5dae3}',
    'html.wg .bx-white:hover{border-color:var(--wg-ink)}',
    /* 상품코드 뱃지 */
    'html.wg .tit_op .pr_code{font-size:13px!important;font-weight:700!important;line-height:26px!important;color:var(--wg-navy)!important;border:1px solid #d5ddf0!important;border-radius:999px;padding:0 14px 0 0!important;overflow:hidden;letter-spacing:.2px}',
    'html.wg .tit_op .pr_code:before{font-size:12px!important;font-weight:600!important;background-color:var(--wg-navy)!important;padding:0 10px 0 13px!important;margin-right:10px!important}',
    /* 안내 박스 */
    'html.wg .lb-danger{border-radius:10px;line-height:1.6}',
    /* 팝업 */
    'html.wg .hd_pops{border:0;border-radius:14px;overflow:hidden;box-shadow:0 20px 50px rgba(16,24,40,.25)}'
  ];

  /* -------------------------------------------------------------------- PC */
  var P = 'html.wg-pc ';
  var pc = [
    /* 상단 */
    P + '#tnb{border-bottom-color:var(--wg-line)}',
    P + '#tnb_inner .tnb_ul li a{font-size:12px;color:var(--wg-sub);transition:color .15s}',
    P + '#tnb_inner .tnb_ul li a:hover{color:var(--wg-navy)}',
    P + '#tnb_inner .tnb_ul li:before{background:var(--wg-line)}',
    P + '#tnb_inner .sch_text li>a{border-radius:6px;background-color:#eef1f6;color:#5b6475;font-size:11px;transition:background-color .15s,color .15s}',
    P + '#tnb_inner .sch_text li:hover>a{background-color:var(--wg-navy);color:#fff}',
    P + '#tnb_inner .sch_text .stxt_bx{border:0;border-radius:12px;box-shadow:var(--wg-shadow);padding:14px 18px;line-height:1.9}',
    P + '#tnb_inner .sch_text .stxt_bx a:hover{color:var(--wg-blue)}',
    /* 검색창 */
    P + '#hd_sch .sch_frm{width:300px;height:42px;padding:0 50px 0 22px;background-color:#fff;border:2px solid var(--wg-navy);border-radius:999px;box-sizing:content-box;transition:box-shadow .2s}',
    P + '#hd_sch .sch_frm:focus-within{box-shadow:0 0 0 4px rgba(10,44,120,.12)}',
    P + '#hd_sch .sch_frm .sch_stx{height:42px;line-height:42px;font-size:14px;background:transparent;box-shadow:none!important}',
    P + '#hd_sch .sch_frm .sch_submit{width:50px;height:42px;line-height:42px;font-size:20px;color:var(--wg-navy);background:transparent;cursor:pointer}',
    /* GNB */
    P + '#gnb{border-color:var(--wg-line)}',
    P + '#gnb.gnd_fixed{background-color:rgba(255,255,255,.94);-webkit-backdrop-filter:saturate(180%) blur(12px);backdrop-filter:saturate(180%) blur(12px);box-shadow:0 6px 24px rgba(16,24,40,.08)}',
    P + '#gnb_inner .gnb_li>ul>li>a{font-size:15px;font-weight:600;letter-spacing:-.3px}',
    P + '#gnb_inner .gnb_li>ul>li>a:after{content:"";position:absolute;left:0!important;right:0!important;bottom:9px;height:2px;border-radius:2px;background:currentColor;transform:scaleX(0);transition:transform .25s ease}',
    P + '#gnb_inner .gnb_li>ul>li:hover>a:after{transform:scaleX(1)}',
    P + '#gnb_inner .gnb_li>ul>li ul{border:0;border-radius:0 0 12px 12px;box-shadow:var(--wg-shadow);padding:10px 0}',
    P + '#gnb_inner .gnb_li>ul>li ul a{line-height:28px;font-size:13px;color:#374151}',
    P + '#gnb_inner .gnb_li>ul>li ul a:hover{background-color:var(--wg-bg);color:var(--wg-navy)}',
    P + '#gnb_inner .all_cate .con_bx{border:0;border-radius:0 0 16px 16px;box-shadow:0 24px 48px rgba(16,24,40,.18);padding:14px 22px}',
    P + '#gnb_inner .all_cate .con_bx .c_box .cate_tit{border-radius:8px;background-color:var(--wg-bg);color:var(--wg-navy);font-weight:700}',
    P + '#gnb_inner .all_cate .con_bx .c_box li a{border-radius:6px;color:#4b5563}',
    P + '#gnb_inner .all_cate .con_bx .c_box li a:hover{background-color:var(--wg-bg);color:var(--wg-navy)}',
    P + '#gnb_inner .all_cate .allc_bt,' + P + '#gnb_inner .gnb_cart{transition:background-color .15s}',
    P + '#gnb_inner .all_cate .allc_bt:hover,' + P + '#gnb_inner .gnb_cart:hover{background-color:var(--wg-bg)}',
    /* 우측 퀵메뉴 */
    P + '#qcr .qcrM{box-shadow:-4px 6px 18px rgba(16,24,40,.08);border-radius:10px 0 0 10px}',
    P + '#qcr .qcrM li{border-color:var(--wg-line)}',
    P + '#qcr .qcrM li:first-child{border-top-left-radius:10px}',
    P + '#qcr .qcrM li:last-child{border-bottom-left-radius:10px}',
    P + '#qcr .qcrM li .ionicons{color:#8a93a3;transition:color .15s}',
    P + '#qcr .qcrM li:hover .ionicons{color:var(--wg-navy)}',
    P + '#qcr .qcrM li .qm_txt{border:0;border-radius:6px;background:var(--wg-ink);color:#fff;font-size:12px}',
    /* 상품 카드 (리스트 공통) */
    P + '.pr_desc li dt{border-color:#eef0f4;border-radius:var(--wg-r);overflow:hidden;background:#f7f8fa;transition:box-shadow .3s,transform .3s}',
    P + '.pr_desc li dt img{display:block;transition:transform .5s cubic-bezier(.2,.7,.2,1)}',
    P + '.pr_desc li:hover dt{box-shadow:0 16px 32px rgba(16,24,40,.13);transform:translateY(-4px)}',
    P + '.pr_desc li:hover dt img{transform:scale(1.05)}',
    P + '.pr_desc li:hover dt:after{background-color:transparent}',
    P + '.pr_desc li dd{text-align:left;padding:0 4px}',
    P + '.pr_desc li .pcode{font-size:11px;color:#9aa1ad;letter-spacing:.2px}',
    P + '.pr_desc li .pname{height:40px;margin:4px 0 0;font-size:14px;font-weight:500;line-height:20px;color:#1f2430;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;transition:color .15s}',
    P + '.pr_desc li:hover .pname{color:var(--wg-navy)}',
    P + '.pr_desc li .price{margin:8px 0 0}',
    P + '.pr_desc li .price .mpr{font-size:18px;font-weight:800;color:#111!important;letter-spacing:-.3px}',
    P + '.pr_desc li .price .mpr span{font-size:13px;font-weight:500;margin-left:1px}',
    P + '.pr_desc li .evicBx{text-align:left}',
    /* 리스트: 타이틀/필터 */
    P + '.tit_navi a:hover{color:var(--wg-navy)}',
    P + '.stit{font-size:30px;font-weight:800;letter-spacing:-.8px;color:var(--wg-ink);margin:18px 0 26px}',
    P + '.cont_inner>img,' + P + '.cont_inner>p>img,' + P + '.cont_inner>a>img{border-radius:16px}',
    P + '.sub_tree{border:0;border-radius:var(--wg-r);background-color:var(--wg-bg);padding:14px 18px}',
    P + '.sub_tree a{color:#4b5563;transition:color .15s}',
    P + '.sub_tree a:hover{color:var(--wg-navy)}',
    P + '.sub_tree li.active a{color:var(--wg-navy);font-weight:700}',
    P + '.ct2_list{border-color:var(--wg-line);border-radius:12px;border-collapse:separate}',
    P + '.ct2_list dt{background-color:var(--wg-bg);border-radius:11px 0 0 11px;color:var(--wg-ink);font-weight:700}',
    P + '.ct2_list dd a{color:#4b5563;transition:color .15s}',
    P + '.ct2_list dd a:hover{color:var(--wg-navy)}',
    P + '.ct2_list dd a.active{color:var(--wg-navy);font-weight:700}',
    P + '.ct2_list dd a:before{background-color:var(--wg-line)}',
    P + '.cont_inner .bd.list1{border-color:var(--wg-line)!important;border-radius:12px;background-color:#fff!important;padding:4px 0}',
    P + '.cont_inner .bd.list1 .ed{height:32px;border-color:#d5dae3;border-radius:8px;padding:0 10px;font-size:13px}',
    P + '.cont_inner .bd.list1 .btn_small{padding:6px 16px;font-size:12px;background:var(--wg-navy);border-color:var(--wg-navy)}',
    P + '.tab_sort{border-color:var(--wg-ink) #fff var(--wg-line);border-top-width:2px;padding:16px 8px}',
    P + '.tab_sort .total{color:var(--wg-sub)}',
    P + '.tab_sort .total b{color:var(--wg-navy)!important;font-weight:800}',
    P + '.tab_sort ul li a{color:#9aa1ad;font-size:13px;transition:color .15s}',
    P + '.tab_sort ul li a.active{color:var(--wg-navy);font-weight:700}',
    P + '.tab_sort select{height:30px;margin-top:-15px;width:96px;border:1px solid #d5dae3;border-radius:8px;padding:0 6px;background-color:#fff}',
    /* 페이징 */
    P + '.pageing{margin-top:40px}',
    P + '.pageing a,' + P + '.pageing .wed_pagelist2,' + P + '.pageing .wed_pagelist{display:inline-block;min-width:34px;height:34px;line-height:34px;padding:0 4px;box-sizing:border-box;border-radius:10px;font-size:14px;text-align:center;text-decoration:none!important;vertical-align:middle;border:0;transition:background-color .15s,color .15s}',
    P + '.pageing a{color:#4b5563;background:transparent}',
    P + '.pageing a:hover{background-color:var(--wg-bg);color:var(--wg-navy)}',
    P + '.pageing .wed_pagelist2{background-color:var(--wg-navy);color:#fff;font-weight:700}',
    P + '.pageing img{opacity:.55;vertical-align:middle}',
    /* 상품 상세 */
    P + '.vi_img_bx .bimg{border:1px solid var(--wg-line);border-radius:18px;overflow:hidden}',
    P + '.vi_img_bx .simg_li li img{border-color:var(--wg-line);border-radius:10px;transition:border-color .15s}',
    P + '.vi_img_bx .simg_li li img:hover{border-color:var(--wg-navy)}',
    P + '.sns_share_wrap{border:0!important;padding-top:14px}',
    P + '.vi_txt_bx .tit{font-size:25px;font-weight:800;line-height:1.35;letter-spacing:-.6px;padding:4px 0 6px;border-bottom:0;color:var(--wg-ink)}',
    P + '.vi_txt_bx .tit img{vertical-align:middle;margin-top:-4px}',
    P + '.vi_txt_bx .tit_op{margin:12px 0 0;padding-bottom:18px;border-bottom:1px solid var(--wg-line)}',
    P + '.vi_txt_bx .tbl_frm01 table{border-collapse:separate;border-spacing:0;border:1px solid var(--wg-line);border-radius:12px;overflow:hidden}',
    P + '.vi_txt_bx .tbl_frm01 th,' + P + '.vi_txt_bx .tbl_frm01 td{border-color:var(--wg-line)!important;padding-top:9px;padding-bottom:9px}',
    P + '.vi_txt_bx .tbl_frm01 th{background-color:var(--wg-bg)!important;color:#4b5563;font-weight:600}',
    P + '.vi_txt_li{border-bottom-color:#eef0f4;padding:10px 0}',
    P + '.vi_txt_li dt{color:#4b5563;line-height:32px}',
    P + '.vi_txt_li select{height:34px;padding:0 8px;border:1px solid #d5dae3;border-radius:8px;background-color:#fff;font-size:13px}',
    P + '.vi_txt_li input[type=text],' + P + '.vi_txt_li input[type=number]{height:32px;border:1px solid #d5dae3;border-radius:8px;padding:0 10px;box-sizing:border-box}',
    P + '.vi_txt_li.list1{background-color:var(--wg-bg)!important;border-radius:12px;border-bottom:0;padding:14px 0;margin-top:10px}',
    P + '.vi_txt_li.list1 input[type=text]{background-color:#fff;font-weight:700}',
    P + '.vi_txt_li.list3{background-color:#f0f4ff!important;border-radius:12px;border:0!important;padding:12px 0}',
    P + '.vi_btn{margin-top:22px;table-layout:fixed}',
    P + '.vi_btn span{padding-right:8px}',
    P + '.vi_btn a.btn_medium{height:52px;line-height:50px;padding:0;font-size:15px;font-weight:700;border-radius:12px;box-sizing:border-box;text-align:center}',
    P + '.vi_rel{border:0;border-radius:18px;background-color:var(--wg-bg);padding:26px 24px 26px;margin-top:44px}',
    P + '.vi_rel .anc_tit2{font-size:19px;font-weight:800;letter-spacing:-.4px;margin:0 0 14px!important}',
    P + '.vi_rel dl dt img{border-radius:12px;background:#fff}',
    P + '.vi_rel dl .pname{font-weight:500}',
    P + '.vi_tab{height:50px;border-bottom:1px solid var(--wg-line)}',
    P + '.vi_tab li,' + P + '.vi_tab li.on{width:20%;height:50px;line-height:50px;margin:0!important;border:0;border-bottom:3px solid transparent;background-color:transparent;box-sizing:border-box;font-size:15px;color:#9aa1ad;transition:color .15s,border-color .15s}',
    P + '.vi_tab li:hover{color:var(--wg-ink)}',
    P + '.vi_tab li.on{color:var(--wg-navy);border-bottom-color:var(--wg-navy);font-weight:800}',
    P + '.tbl_frm03 table{border-collapse:separate;border-spacing:0;border:1px solid var(--wg-line);border-radius:12px;overflow:hidden}',
    P + '.tbl_frm03 th{background-color:var(--wg-bg)!important}',
    P + '.tbl_frm03 th,' + P + '.tbl_frm03 td{border-color:var(--wg-line)!important}',
    /* 메인 */
    P + '.mtit .stxt{display:inline-block;font-size:13px;font-weight:700;letter-spacing:.3px;padding:7px 14px;border-radius:999px;background-color:#eef3ff}',
    P + '.mtit .txt{font-size:32px;font-weight:800;letter-spacing:-.6px;border-bottom:0!important;margin-top:14px;display:block}',
    P + '.con_bn01 .bnr01{border-color:var(--wg-line);border-radius:18px}',
    P + '.con_bn01 .bnr02 ul li{border-color:var(--wg-line);border-radius:16px;overflow:hidden;transition:box-shadow .3s,transform .3s}',
    P + '.con_bn01 .bnr02 ul li:hover{box-shadow:var(--wg-shadow);transform:translateY(-3px)}',
    P + '.con_bn01 .bnr02 ul li img{display:block}',
    P + '.con_bn01 .slick-arrow{border-color:var(--wg-line)}',
    P + '.con_bn02 .bnr01 p{border-radius:16px}',
    P + '.con_bn02 .bnr01 p img{border-radius:16px;transition:transform .5s cubic-bezier(.2,.7,.2,1)}',
    P + '.con_bn02 .bnr01 p:hover img{transform:scale(1.04)}',
    P + '.con_bn02 .bnr02{border-radius:18px}',
    P + '.mdpick .mdp_li .pimg{border-color:var(--wg-line);border-radius:16px;overflow:hidden}',
    P + '.mdpick .mdp_li .pinfo,' + P + '.cate_pick li .pinfo{border-radius:16px;background:rgba(10,22,55,.66);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}',
    P + '.mdpick .slick-arrow{color:rgba(10,44,120,.25);transition:color .15s}',
    P + '.mdpick .slick-arrow:hover{color:var(--wg-navy)}',
    P + '.cate_pick h3{font-size:23px;font-weight:800;letter-spacing:-.5px}',
    P + '.cate_pick h3:before{border-radius:3px}',
    P + '.cate_pick li .pimg{border-color:var(--wg-line);border-radius:16px;overflow:hidden}',
    P + '.cate_pick li:first-child .pimg,' + P + '.cate_pick li:first-child .pinfo{border-radius:20px}',
    P + '.cate_pick li .pnum{font-weight:800;color:var(--wg-navy);border-bottom:2px solid var(--wg-navy)}',
    /* 리스트 상단 BEST PRODUCT */
    P + '.pg_best{background-color:var(--wg-bg);border-radius:20px;padding:30px 20px 22px}',
    P + '.pg_best h3{font-size:22px;font-weight:800;letter-spacing:-.3px;color:var(--wg-ink)}',
    P + '.pg_best dl{border-radius:16px;transition:box-shadow .3s,transform .3s}',
    P + '.pg_best dl:hover{box-shadow:0 16px 32px rgba(16,24,40,.12);transform:translateY(-4px)}',
    P + '.pg_best dl dt{margin:5px 5px 12px;border-radius:12px;overflow:hidden}',
    P + '.pg_best dl dt img{display:block}',
    P + '.pg_best dl .pcode{color:#9aa1ad}',
    P + '.pg_best dl .pname{font-size:13px;font-weight:500;color:#1f2430}',
    P + '.pg_best dl .price .mpr{font-size:17px;font-weight:800;color:#111!important;letter-spacing:-.3px}',
    P + '.pg_best dl .price .mpr span{font-weight:500}',
    /* 하단 */
    P + '.ft_allc h2{background:var(--wg-ink);border-radius:10px 10px 0 0}',
    P + '.ft_allc .ft_allc_bt{background-color:#eef0f4;color:var(--wg-sub);border-radius:0 0 10px 10px}',
    P + '.ft_allc th,' + P + '.ft_allc td{border-color:var(--wg-line)}',
    /* 표(table) 배치는 둥근 모서리를 자르지 못해 안쪽 이미지가 모서리 선을 덮으므로 flex 로 바꿔 잘라냅니다 */
    P + '.ft_cs{display:flex;width:100%;box-sizing:border-box;overflow:hidden;border-color:var(--wg-line);border-radius:14px;background:#fff}',
    P + '.ft_cs dl{display:block;flex:1 1 0;width:auto;min-width:0;border-right-color:var(--wg-line)}',
    P + '.ft_cs .cs_svc{width:auto;flex:1 1 0}',
    P + '.ft_cs dl img{max-width:100%;height:auto}',
    P + '.m_brand .m_br_inner{overflow:hidden}',
    P + '.ft_cs .cs_bank .btn_bx a{border-radius:8px;transition:background-color .15s,color .15s}',
    P + '.ft_cs .cs_bank .btn_bx a:hover{background-color:var(--wg-navy)}',
    P + '.fgnb{border-radius:10px;background-color:#1c2333}',
    P + '.m_brand h2{background-color:var(--wg-navy);border-radius:12px 12px 0 0;font-weight:600}',
    P + '.m_brand .m_br_inner{border-color:var(--wg-line);border-radius:0 0 12px 12px}',
    P + '.m_brand .m_br_inner li{border-left-color:var(--wg-line)}',
    P + '.m_brand .slick-arrow{border-radius:8px}',
    /* 하단 고객서비스: 이미지 타일을 아이콘+글자 타일로 교체 (initSvcTiles) */
    P + '.cs_svc li.wg-svc{height:96px;margin-bottom:8px}',
    P + '.cs_svc li.wg-svc>img,' + P + '.cs_svc li.wg-svc>a>img{display:none}',
    P + '.cs_svc .wg-svc-t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;width:100%;height:96px;box-sizing:border-box;border:1px solid var(--wg-line);border-radius:14px;background:#fff;color:var(--wg-navy);text-decoration:none!important;transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s,background-color .2s,border-color .2s,color .2s}',
    P + '.cs_svc .wg-svc-t svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
    P + '.cs_svc .wg-svc-t span{font-size:13px;font-weight:600;letter-spacing:-.3px;color:#374151;transition:color .2s}',
    P + '.cs_svc .wg-svc-t{cursor:pointer}',
    P + '.cs_svc .wg-svc-t svg{transition:transform .3s cubic-bezier(.2,.7,.2,1)}',
    P + '.cs_svc .wg-svc-t:hover{border-color:transparent;background:linear-gradient(135deg,var(--wg-navy),#1d4fd8 60%,var(--wg-blue));color:#fff}',
    P + '.cs_svc .wg-svc-t:hover span{color:#fff}',
    P + '.cs_svc .wg-svc-t:hover svg{transform:translateY(-3px) scale(1.12)}',
    P + '.cs_svc .wg-svc-t:focus-visible{outline:2px solid var(--wg-blue);outline-offset:2px}',
    /* 유의사항 팝업 */
    '#wg-modal{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(7,18,45,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .25s}',
    '#wg-modal.on{opacity:1}',
    '#wg-modal .wg-md{position:relative;width:100%;max-width:440px;box-sizing:border-box;padding:34px 32px 28px;border-radius:22px;background:#fff;box-shadow:0 30px 70px rgba(7,18,45,.35);font-family:var(--wg-font);text-align:center;transform:translateY(18px) scale(.97);transition:transform .3s cubic-bezier(.2,.7,.2,1)}',
    '#wg-modal.on .wg-md{transform:none}',
    '#wg-modal .wg-md-ic{display:flex;align-items:center;justify-content:center;width:60px;height:60px;margin:0 auto 16px;border-radius:50%;background:linear-gradient(135deg,var(--wg-navy),#1d4fd8 60%,var(--wg-blue));color:#fff}',
    '#wg-modal .wg-md-ic svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    '#wg-modal h3{margin:0 0 14px;font-size:21px;font-weight:800;letter-spacing:-.5px;color:var(--wg-ink)}',
    '#wg-modal p{margin:0 0 10px;font-size:14.5px;line-height:1.7;color:#4b5563;word-break:keep-all}',
    '#wg-modal p b{color:var(--wg-navy);font-weight:700}',
    '#wg-modal .wg-md-note{margin-top:16px;padding:13px 14px;border-radius:12px;background:var(--wg-bg);font-size:13.5px}',
    '#wg-modal .wg-md-note a{color:var(--wg-navy);font-weight:800;text-decoration:none}',
    '#wg-modal .wg-md-ok{display:block;width:100%;height:50px;margin-top:20px;border:0;border-radius:13px;background:linear-gradient(135deg,var(--wg-navy),#1d4fd8 60%,var(--wg-blue));color:#fff;font-size:15px;font-weight:700;font-family:var(--wg-font);cursor:pointer;transition:box-shadow .2s,transform .2s}',
    '#wg-modal .wg-md-ok:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(29,79,216,.32)}',
    '#wg-modal .wg-md-x{position:absolute;top:14px;right:14px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:#9aa1ad;font-size:22px;line-height:34px;cursor:pointer;transition:background-color .15s,color .15s}',
    '#wg-modal .wg-md-x:hover{background:var(--wg-bg);color:var(--wg-ink)}'
  ];

  /* ---------------------------------------------------------------- 모바일 */
  var M = 'html.wg-m ';
  var mo = [
    M + 'body{background:#fff}',
    /* 헤더 */
    M + '#m_gnb{height:62px;border-bottom:0}',
    M + '#m_gnb .logo img{height:48px;margin:7px 0}',
    M + '#m_gnb .btn_sidem,' + M + '#m_gnb .btn_cart{color:var(--wg-navy)}',
    M + '#m_gnb .btn_sidem{left:16px}',
    M + '#m_gnb .btn_cart .ic_num{background-color:var(--wg-navy)}',
    M + '#hd_sch{padding:4px 14px 12px;background-color:#fff;border-bottom:1px solid var(--wg-line)}',
    M + '#header.active #hd_sch{border-bottom:0;box-shadow:0 8px 20px rgba(16,24,40,.08)}',
    M + '#hd_sch section{border:2px solid var(--wg-navy);border-radius:999px}',
    M + '#hd_sch .search_inp{width:calc(100% - 46px);height:38px;line-height:38px;padding:0 0 0 18px;font-size:15px;background:transparent;box-shadow:none!important}',
    M + '#hd_sch #sch_submit{width:46px;height:38px;font-size:18px;color:var(--wg-navy);background-color:transparent}',
    /* 인기검색어 */
    M + '.m_rkw_se{border-bottom:1px solid var(--wg-line)}',
    M + '.btn_verPC{border-radius:6px}',
    /* 카테고리 내비 */
    M + '#gnb{background:#fff!important;padding:8px 9px 4px;box-sizing:border-box;border-bottom:8px solid var(--wg-bg)}',
    M + '#gnb li{border:0!important;padding:3px;background:transparent!important}',
    M + '#gnb li a{height:36px;line-height:36px;font-size:13px;font-weight:600;letter-spacing:-.3px;color:var(--wg-ink)!important;background-color:var(--wg-bg)!important;border-radius:10px}',
    M + '#gnb li a:active{background-color:#e7ecf5!important}',
    M + '#gnb .gnb_sl select{width:100%;height:36px;margin:0 0 4px;padding:0 8px;font-size:12px;color:#4b5563;border:1px solid #d5dae3;border-radius:10px;background-color:#fff}',
    /* 메인 */
    M + '.mbm_bn01{border-top:0;padding:10px 9px 4px;background:#fff}',
    M + '.mbm_bn01 li{width:25%;border:0!important;padding:3px;box-sizing:border-box}',
    M + '.mbm_bn01 li img{display:block;border-radius:14px}',
    M + '.mbm_bn02{margin:8px 12px 0}',
    M + '.mbm_bn02 li img,' + M + '.eve_li li img{display:block;border-radius:12px}',
    M + '.eve_li ul{margin:10px 12px 0}',
    M + '.mtit{background:none;padding:0 12px}',
    M + '.mtit span{font-size:20px;font-weight:800;letter-spacing:-.5px;color:var(--wg-ink)}',
    M + '.mtit b{font-weight:800;color:var(--wg-navy)}',
    M + '.mtit2 span{font-size:20px;font-weight:800;letter-spacing:-.5px}',
    M + '.mtit2 span:before,' + M + '.mtit2 span:after{display:none}',
    /* 상품 카드 */
    M + '.pr_desc li dt,' + M + '.pr_slide dl dt,' + M + '.pg_best dl dt,' + M + '.pg_best2 dl dt{border-color:#eef0f4;border-radius:12px;overflow:hidden;background:#f7f8fa}',
    M + '.pr_desc li dt img,' + M + '.pr_slide dl dt img,' + M + '.pg_best dl dt img,' + M + '.pg_best2 dl dt img{display:block}',
    M + '.pr_slide dl:hover dt,' + M + '.pg_best dl:hover dt,' + M + '.pg_best2 dl:hover dt{border-color:#eef0f4}',
    M + '.pr_desc li dd,' + M + '.pr_slide dl dd,' + M + '.pg_best dl dd,' + M + '.pg_best2 dl dd{text-align:left;padding:0 2px}',
    M + '.pr_desc li .pcode,' + M + '.pr_slide dl .pcode,' + M + '.pg_best dl .pcode,' + M + '.pg_best2 dl .pcode{color:#9aa1ad;margin-bottom:0}',
    M + '.pr_desc li .pname,' + M + '.pr_slide dl .pname,' + M + '.pg_best dl .pname,' + M + '.pg_best2 dl .pname{height:34px;margin:3px 0 0;font-size:12.5px!important;font-weight:500;line-height:17px!important;color:#1f2430;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}',
    M + '.pr_desc li .price .mpr,' + M + '.pr_slide dl .price .mpr,' + M + '.pg_best dl .price .mpr,' + M + '.pg_best2 dl .price .mpr{font-size:15px!important;font-weight:800;color:#111!important;letter-spacing:-.3px}',
    M + '.pr_desc li .price .mpr span,' + M + '.pr_slide dl .price .mpr span,' + M + '.pg_best dl .price .mpr span,' + M + '.pg_best2 dl .price .mpr span{font-size:12px!important;font-weight:500;color:#111;margin-left:1px}',
    M + '.pr_desc li .evicBx img,' + M + '.pg_best dl .evicBx img{margin:1px 0}',
    M + '.pr_slide .slick-arrow,' + M + '.pg_best .slick-arrow,' + M + '.pg_best2 .slick-arrow{border:0;border-radius:50%;width:30px;height:30px;margin-top:-30px;background-color:#fff;box-shadow:0 4px 12px rgba(16,24,40,.18)}',
    M + '.pr_slide .slick-next,' + M + '.pg_best .slick-next,' + M + '.pg_best2 .slick-next{right:-4px}',
    M + '.pr_slide .slick-prev,' + M + '.pg_best .slick-prev,' + M + '.pg_best2 .slick-prev{left:-4px}',
    /* 리스트 */
    M + '#content_title{padding-top:26px;font-size:20px;font-weight:800;letter-spacing:-.5px;color:var(--wg-ink)}',
    M + '#content_title:after{width:24px;height:3px;border-radius:3px;margin:10px auto 22px;background-color:var(--wg-navy)}',
    M + '#sct_ct{margin:0 12px;padding:10px 14px;border-radius:14px;background-color:var(--wg-bg)}',
    M + '#sct_ct ul li a{font-size:13px;line-height:2.1;color:#4b5563;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    M + '#sct_ct ul li a.sct_here{color:var(--wg-navy);font-weight:700}',
    M + '.pg_best,' + M + '.pg_best2{background-color:var(--wg-bg);padding:22px 8px 32px;margin-top:14px}',
    M + '.pg_best h3,' + M + '.pg_best2 h3{font-size:19px;font-weight:800;letter-spacing:-.4px;color:var(--wg-ink)}',
    M + '.pg_best .ic_best{width:24px;height:24px;line-height:24px;font-size:12px;border-radius:12px 0 10px 0;background-color:var(--wg-navy)}',
    M + '.pg_best dl:first-child .ic_best{background-color:#e5382b}',
    M + '#sct_sort{border-top:2px solid var(--wg-ink);border-bottom-color:var(--wg-line)}',
    M + '#sct_sort .count strong{color:var(--wg-navy)}',
    M + '.pg_wrap{padding:6px 0 26px}',
    M + '.pageing .btn_lsmall{border-radius:10px;padding:8px 14px}',
    M + '.pageing .btn_lsmall.grey{background:var(--wg-navy);border-color:var(--wg-navy)}',
    M + '.pageing span.active{font-weight:800;color:var(--wg-navy)}',
    /* 상세 */
    M + '.sp_wrap .subject{font-size:19px;font-weight:800;line-height:1.4;letter-spacing:-.5px;color:var(--wg-ink)}',
    M + '.sp_wrap .subject .tit_op{margin-top:10px}',
    M + '.sp_wrap .sit_frm01 table{border-collapse:separate;border-spacing:0;border:1px solid var(--wg-line);border-radius:10px;overflow:hidden}',
    M + '.sp_wrap .sit_frm01 th,' + M + '.sp_wrap .sit_frm01 td{border-color:var(--wg-line)}',
    M + '.sp_wrap .sit_frm01 th{background:var(--wg-bg);color:#4b5563}',
    M + '.sp_obox{border-color:#eef0f4!important}',
    M + '.sp_obox .tlst{color:#4b5563}',
    M + '.sp_obox select,' + M + '.sel_option{height:40px;padding:0 10px;font-size:14px;border:1px solid #d5dae3;border-radius:10px;background-color:#fff}',
    M + '.sp_obox input[type=text],' + M + '.sp_obox input[type=number],' + M + '.sp_tbox input[type=text],' + M + '.sp_tbox input[type=number]{height:36px;border:1px solid #d5dae3;border-radius:10px;padding:0 10px;box-sizing:border-box;font-size:14px}',
    M + '#sit_tot_views input[type=text]{background-color:var(--wg-bg);border-color:var(--wg-bg);font-weight:700}',
    M + '.sp_btn a.btn_large{height:50px;line-height:48px;padding:0;font-size:15px;font-weight:700;border-radius:12px;box-sizing:border-box}',
    M + '.sp_tab nav li a{font-size:13px;color:#9aa1ad}',
    M + '.sp_tab nav li.active a{color:var(--wg-navy);font-weight:800}',
    /* 하단 고정바 */
    M + '.ft_navi{padding:8px 8px calc(8px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);-webkit-backdrop-filter:saturate(180%) blur(12px);backdrop-filter:saturate(180%) blur(12px);box-shadow:0 -6px 20px rgba(16,24,40,.1)}',
    M + '.ft_navi li a{height:42px;line-height:42px;font-size:14px;border-radius:12px;margin:0 3px;letter-spacing:-.4px}',
    M + '.btn_top,' + M + '.btn_bottom{width:36px;height:36px;line-height:36px;right:10px;background:rgba(255,255,255,.96);color:var(--wg-navy);box-shadow:0 4px 14px rgba(16,24,40,.2)}',
    M + '.btn_top{bottom:112px}',
    M + '.btn_bottom{bottom:70px}',
    /* 사이드 메뉴 */
    M + '#slideMenu .btn_medium{border-radius:10px}',
    M + '.ft_cs{border-top-color:var(--wg-ink)}'
  ];

  /* ============================================================ 다이나믹 레이어
   * 색 구성(네이비 그라데이션 + 옐로 포인트)과 움직임을 담당합니다.
   * THEME.dynamic = false 로 두면 이 레이어 전체가 꺼집니다. */
  var GRAD = 'linear-gradient(135deg,var(--wg-navy) 0%,#1d4fd8 60%,var(--wg-blue) 100%)';
  var EASE = 'cubic-bezier(.2,.7,.2,1)';

  var dynCommon = [
    ':root{--wg-accent:' + (THEME.accent || '#ffb800') + '}',
    '@keyframes wgUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}',
    '@keyframes wgFade{from{opacity:0}to{opacity:1}}',
    '@keyframes wgShine{from{transform:translateX(-120%) skewX(-20deg)}to{transform:translateX(320%) skewX(-20deg)}}',
    '@keyframes wgPulse{0%{box-shadow:0 0 0 0 rgba(47,107,255,.45)}100%{box-shadow:0 0 0 14px rgba(47,107,255,0)}}',
    /* 스크롤 진행 바 */
    '#wg-progress{position:fixed;top:0;left:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--wg-accent),var(--wg-blue));z-index:99999;pointer-events:none}',
    /* 스크롤 등장 */
    'html.wg .wg-rv{opacity:0;transform:translateY(34px) scale(.98);transition:opacity .7s ' + EASE + ',transform .7s ' + EASE + '}',
    'html.wg .wg-rv.wg-in{opacity:1;transform:none}',
    /* 주요 버튼: 그라데이션 + 빛 지나가는 효과 */
    'html.wg .wset{background:' + GRAD + ';border-color:transparent;position:relative;overflow:hidden}',
    'html.wg .wset:hover{background:' + GRAD + ';border-color:transparent;transform:translateY(-2px);box-shadow:0 12px 26px rgba(29,79,216,.38)}',
    'html.wg .wset:after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-120%) skewX(-20deg);pointer-events:none}',
    'html.wg .wset:hover:after{animation:wgShine .9s ease}',
    'html.wg .vi_btn1:hover,html.wg .vi_btn2:hover{transform:translateY(-2px)}',
    /* 섹션 타이틀 그라데이션 글자 */
    'html.wg .mtit .txt,html.wg .mtit>span{background:' + GRAD + ';-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}',
    /* 따라다니는 구매 바 */
    '#wg-buybar{position:fixed;left:0;right:0;z-index:1990;transition:transform .45s ' + EASE + ',opacity .3s;opacity:0;pointer-events:none}',
    '#wg-buybar.on{opacity:1;pointer-events:auto;transform:none!important}',
    '#wg-buybar .wg-bb-in{display:flex;align-items:center;gap:14px;margin:0 auto;box-sizing:border-box}',
    '#wg-buybar img{width:44px;height:44px;border-radius:10px;object-fit:cover;flex:none;background:#f3f5f9}',
    '#wg-buybar .wg-bb-t{flex:1;min-width:0;font-size:15px;font-weight:700;color:var(--wg-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.3px}',
    '#wg-buybar .wg-bb-p{flex:none;font-size:13px;color:var(--wg-sub)}',
    '#wg-buybar .wg-bb-p b{font-size:19px;font-weight:800;color:var(--wg-navy);margin:0 2px 0 6px;letter-spacing:-.4px}',
    '#wg-buybar button{flex:none;height:44px;padding:0 26px;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:var(--wg-font);transition:transform .15s,box-shadow .15s}',
    '#wg-buybar button:hover{transform:translateY(-2px)}',
    '#wg-buybar .wg-bb-cart{background:#fff;border:1.5px solid var(--wg-navy);color:var(--wg-navy)}',
    '#wg-buybar .wg-bb-buy{background:' + GRAD + ';border:0;color:#fff;box-shadow:0 8px 20px rgba(29,79,216,.32)}',
    '@media (prefers-reduced-motion:reduce){html.wg .wg-rv{opacity:1!important;transform:none!important;transition:none!important}html.wg *{animation:none!important}}'
  ];

  var dynPc = [
    /* GNB: 네이비 그라데이션 바 */
    P + '#gnb{background:linear-gradient(90deg,#071f57 0%,var(--wg-navy) 30%,#1746b8 70%,#071f57 100%);border-color:transparent!important}',
    P + '#gnb.gnd_fixed{background:linear-gradient(90deg,rgba(7,31,87,.94),rgba(23,70,184,.94),rgba(7,31,87,.94));box-shadow:0 10px 30px rgba(7,31,87,.28)}',
    P + '#gnb_inner .gnb_li>ul>li>a{color:#fff!important;font-weight:600}',
    P + '#gnb_inner .gnb_li>ul>li:hover>a{color:var(--wg-accent)!important}',
    P + '#gnb_inner .gnb_li>ul>li>a:after{background:var(--wg-accent);height:3px;bottom:0;border-radius:3px 3px 0 0}',
    P + '#gnb_inner .all_cate .allc_bt,' + P + '#gnb_inner .gnb_cart a{color:#fff!important}',
    P + '#gnb_inner .all_cate .allc_bt,' + P + '#gnb_inner .gnb_cart{border-color:rgba(255,255,255,.14)!important}',
    P + '#gnb_inner .all_cate .allc_bt:hover,' + P + '#gnb_inner .gnb_cart:hover{background-color:rgba(255,255,255,.14)}',
    P + '#gnb_inner .gnb_li>ul>li ul{border-top:3px solid var(--wg-accent);border-radius:0 0 14px 14px;animation:wgUp .25s ease both}',
    P + '#gnb_inner .gnb_li>ul>li ul a{transition:padding .2s,background-color .15s,color .15s}',
    P + '#gnb_inner .gnb_li>ul>li ul a:hover{padding-left:21px}',
    /* 검색창 */
    P + '#hd_sch .sch_frm{border-color:transparent;background:linear-gradient(#fff,#fff) padding-box,' + GRAD + ' border-box}',
    P + '#hd_sch .sch_frm .sch_submit{width:38px;height:38px;line-height:38px;top:2px;right:2px;border-radius:50%;font-size:18px;color:#fff;background:' + GRAD + ';transition:transform .2s}',
    P + '#hd_sch .sch_frm .sch_submit:hover{transform:scale(1.08) rotate(-8deg)}',
    /* 메인 */
    P + '#mbn_wrap{border-radius:0 0 44px 44px}',
    P + '#container{animation:wgFade .5s ease}',
    P + '.mtit .stxt{display:table;margin:0 auto 12px;background:var(--wg-navy);color:#fff!important;letter-spacing:.5px}',
    P + '.mtit .txt{margin-top:0}',
    P + '.mtit .txt{font-size:36px;letter-spacing:-1px;position:relative;display:inline-block!important;padding-bottom:16px}',
    P + '.mtit .txt:after{content:"";position:absolute;left:50%;bottom:0;width:44px;height:5px;margin-left:-22px;border-radius:5px;background:var(--wg-accent);transition:width .5s ' + EASE + ',margin-left .5s ' + EASE + '}',
    P + '.mtit.wg-in .txt:after,' + P + '.mtit:hover .txt:after{width:100%;margin-left:-50%}',
    P + '.con_bn01 .bnr02 ul li img,' + P + '.con_bn01 .bnr01 img{transition:transform .6s ' + EASE + '}',
    P + '.con_bn01 .bnr02 ul li:hover img{transform:scale(1.06)}',
    P + '.con_bn02 .bnr01 p{position:relative;overflow:hidden}',
    P + '.mdpick .mdp_li{transition:transform .35s ' + EASE + '}',
    P + '.mdpick .mdp_li:hover{transform:translateY(-8px)}',
    P + '.mdpick .mdp_li .pimg{transition:box-shadow .35s}',
    P + '.mdpick .mdp_li:hover .pimg{box-shadow:0 22px 40px rgba(7,31,87,.22)}',
    P + '.mdpick .mdp_li .pinfo,' + P + '.cate_pick li .pinfo{background:linear-gradient(180deg,rgba(7,31,87,.2) 0%,rgba(7,31,87,.88) 100%);-webkit-backdrop-filter:none;backdrop-filter:none}',
    P + '.mdpick .mdp_li .pinfo dl,' + P + '.cate_pick li .pinfo dl{vertical-align:bottom;transform:translateY(14px);transition:transform .35s ' + EASE + '}',
    P + '.mdpick .mdp_li:hover .pinfo dl,' + P + '.cate_pick li:hover .pinfo dl{transform:none}',
    P + '.cate_pick li .pimg img{transition:transform .6s ' + EASE + '}',
    P + '.cate_pick li:hover .pimg img{transform:scale(1.07)}',
    P + '.cate_pick li .pnum{left:10px;top:10px;width:30px;height:30px;line-height:30px;padding:0;border:0;border-radius:50%;background:' + GRAD + ';color:#fff;font-size:13px;z-index:30;box-shadow:0 6px 14px rgba(7,31,87,.3)}',
    P + '.cate_pick h3{font-size:26px}',
    P + '.cate_pick h3:before{background:var(--wg-accent)!important;width:6px}',
    /* 상품 카드: 떠오르는 카드 + 호버 액션 */
    P + '.pr_desc li a{border-radius:18px;padding-bottom:14px;transition:background-color .3s,box-shadow .3s,transform .35s ' + EASE + '}',
    P + '.pr_desc li:hover a{background-color:#fff;box-shadow:0 20px 44px rgba(7,31,87,.16);transform:translateY(-8px)}',
    P + '.pr_desc li:hover dt{box-shadow:none;transform:none}',
    P + '.pr_desc li dd{padding:0 10px}',
    P + '.pr_desc li dt:before{content:"자세히 보기  →";position:absolute;left:50%;bottom:14px;z-index:12;white-space:pre;padding:9px 18px;border-radius:999px;font-size:12px;font-weight:700;color:#fff;background:' + GRAD + ';box-shadow:0 8px 18px rgba(7,31,87,.35);opacity:0;transform:translate(-50%,16px);transition:opacity .3s,transform .35s ' + EASE + '}',
    P + '.pr_desc li:hover dt:before{opacity:1;transform:translate(-50%,0)}',
    P + '.pr_desc li:hover dt img{transform:scale(1.08)}',
    P + '.pr_desc li .price .mpr{color:var(--wg-navy)!important;font-size:19px}',
    P + '.pg_best dl:hover{transform:translateY(-8px);box-shadow:0 20px 44px rgba(7,31,87,.16)}',
    P + '.pg_best dl dt img{transition:transform .6s ' + EASE + '}',
    P + '.pg_best dl:hover dt img{transform:scale(1.07)}',
    P + '.pg_best dl .price .mpr{color:var(--wg-navy)!important}',
    /* 리스트: 카테고리 칩 */
    P + '.stit{font-size:36px;letter-spacing:-1.2px;background:' + GRAD + ';-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}',
    P + '.sub_tree{background:transparent;padding:0;text-align:center;overflow:visible}',
    P + '.sub_tree:after{content:"";display:block;clear:both}',
    P + '.sub_tree li{width:auto!important;padding:4px;float:none;display:inline-block}',
    P + '.sub_tree a{display:block;padding:9px 18px;border-radius:999px;border:1px solid #dfe4ee;background:#fff;color:#374151;font-weight:500;transition:all .25s ' + EASE + '}',
    P + '.sub_tree a:hover{border-color:var(--wg-navy);color:var(--wg-navy);transform:translateY(-3px);box-shadow:0 8px 18px rgba(7,31,87,.14)}',
    P + '.sub_tree li.active a{background:' + GRAD + ';border-color:transparent;color:#fff;font-weight:700;box-shadow:0 8px 18px rgba(29,79,216,.3)}',
    P + '.tab_sort{position:sticky;top:48px;z-index:60;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:0;height:auto;padding:12px 8px;line-height:28px}',
    P + '.tab_sort .total,' + P + '.tab_sort ul{height:auto}',
    P + '.tab_sort ul li a{padding:0 14px;border-radius:999px;line-height:28px;transition:all .2s}',
    P + '.tab_sort ul li a:hover{background:var(--wg-bg);color:var(--wg-navy)}',
    P + '.tab_sort ul li a.active{background:var(--wg-navy);color:#fff}',
    P + '.pageing a:hover{transform:translateY(-2px)}',
    P + '.pageing .wed_pagelist2{background:' + GRAD + ';box-shadow:0 8px 16px rgba(29,79,216,.3)}',
    /* 상세 */
    P + '.vi_img_bx .bimg{cursor:zoom-in;box-shadow:0 20px 44px rgba(7,31,87,.1)}',
    P + '.vi_img_bx .bimg img{transition:transform .35s ' + EASE + ';display:block}',
    P + '.vi_img_bx .bimg.wg-zoom img{transform:scale(2)}',
    P + '.vi_txt_bx .tit{font-size:28px}',
    P + '.vi_txt_li.list1{background:linear-gradient(135deg,#f3f6fd,#eaf0ff)!important}',
    P + '.vi_btn a.btn_medium{height:56px;line-height:54px;font-size:16px}',
    P + '.vi_btn a.wset{line-height:56px}',
    P + '.vi_tab li{position:relative}',
    P + '.vi_tab li:after{content:"";position:absolute;left:50%;right:50%;bottom:0;height:3px;background:var(--wg-accent);transition:left .3s,right .3s}',
    P + '.vi_tab li:hover:after{left:20%;right:20%}',
    P + '.vi_tab li.on{border-bottom-color:transparent}',
    P + '.vi_tab li.on:after{left:0;right:0;background:' + GRAD + '}',
    P + '.vi_rel dl{transition:transform .35s ' + EASE + '}',
    P + '.vi_rel dl:hover{transform:translateY(-6px)}',
    P + '#wg-buybar{top:48px;transform:translateY(-110%);background:rgba(255,255,255,.95);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(7,31,87,.14)}',
    P + '#wg-buybar .wg-bb-in{width:1260px;padding:10px 0}',
    /* 그림자·떠오름이 부모 박스에서 잘리지 않게: 자르는 대신 float 만 감싸도록 변경 */
    P + '.pr_desc,' + P + '.pg_best,' + P + '.con_bn01,' + P + '.con_bn02,' + P + '.cont_wrap,' + P + '.company,' + P + '#ft{overflow:visible;display:flow-root}',
    P + '.pr_desc ul,' + P + '.company ul,' + P + '.con_bn01 .bnr02 ul{overflow:visible;display:flow-root}',
    P + '.pr_desc li,' + P + '.company li{overflow:visible}',
    P + '.con_bn01 .bnr02,' + P + '.vi_info,' + P + '.vi_img_bx,' + P + '.vi_txt_bx{overflow:visible}',
    P + '.mdpick .slick-list{padding:20px 0 48px!important;margin:-20px 0 -48px}',
    P + '.vi_rel .swiper{padding:10px 0 0;margin-top:-10px}',
    /* 우측 퀵메뉴 */
    P + '#qcr .qcrM li{transition:transform .2s}',
    P + '#qcr .qcrM li:hover{transform:translateX(-4px)}',
    P + '#qcr .qcrM li:hover .ionicons{color:#fff;background:var(--wg-navy)}'
  ];

  var dynMo = [
    M + '#container{animation:wgFade .45s ease}',
    M + '#hd_sch section{border-color:transparent;background:linear-gradient(#fff,#fff) padding-box,' + GRAD + ' border-box}',
    M + '#hd_sch #sch_submit{width:34px;height:34px;margin:2px;border-radius:50%;color:#fff;background:' + GRAD + ';font-size:15px;padding:0}',
    M + '#hd_sch .search_inp{width:calc(100% - 40px)}',
    M + '#m_gnb .btn_cart .ic_num{background:var(--wg-accent);color:#111;font-weight:700}',
    /* 카테고리 칩 */
    M + '#gnb ul{display:flex;flex-wrap:wrap;justify-content:center}',
    M + '#gnb li{width:auto;float:none;flex:0 0 auto;clear:none!important}',
    M + '#gnb li a{padding:0 15px;border:1px solid #dfe4ee;background-color:#fff!important;border-radius:999px;color:var(--wg-navy)!important;transition:transform .15s,background-color .15s}',
    M + '#gnb li a:active{transform:scale(.94);background-color:#eef3ff!important}',
    M + '#gnb ul:before{content:"";flex:0 0 100%;order:1}',
    M + '#gnb li.gnb_sl{flex:0 0 33.333%;order:2;box-sizing:border-box;padding-top:6px}',
    'html.wg-m.wg-view .btn_top{bottom:176px}',
    'html.wg-m.wg-view .btn_bottom{bottom:134px}',
    /* 메인 */
    M + '.mbm_bn01 li img{transition:transform .2s}',
    M + '.mbm_bn01 li:active img{transform:scale(.93)}',
    M + '.mtit{margin-bottom:4px}',
    M + '.mtit span{font-size:22px;padding-bottom:10px;position:relative}',
    M + '.mtit span:after{content:"";position:absolute;left:50%;bottom:0;width:28px;height:4px;margin-left:-14px;border-radius:4px;background:var(--wg-accent)}',
    M + '.mtit b{-webkit-text-fill-color:var(--wg-blue)}',
    /* 리스트: 2열 큰 카드 */
    M + '.pr_desc.wli3 li{width:48.5%;margin:0 0 22px 3%!important;clear:none!important}',
    M + '.pr_desc.wli3 li:nth-child(2n+1){margin-left:0!important;clear:both!important}',
    M + '.pr_desc.wli3 li dt{border-radius:16px}',
    M + '.pr_desc.wli3 li .pname{height:38px;font-size:13.5px!important;line-height:19px!important;margin-top:5px}',
    M + '.pr_desc.wli3 li .price .mpr{font-size:17px!important;color:var(--wg-navy)!important}',
    M + '.pr_desc li a{transition:transform .2s}',
    M + '.pr_desc li a:active{transform:scale(.97)}',
    M + '.pr_slide dl .price .mpr,' + M + '.pg_best dl .price .mpr,' + M + '.pg_best2 dl .price .mpr{color:var(--wg-navy)!important}',
    M + '#content_title{font-size:24px;letter-spacing:-.8px}',
    M + '#content_title span{background:' + GRAD + ';-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}',
    M + '#content_title:after{background-color:var(--wg-accent);width:28px;height:4px}',
    M + '#sct_ct{background:transparent;padding:0 8px;margin:0 4px 6px}',
    M + '#sct_ct ul{display:flex;flex-wrap:wrap;justify-content:center}',
    M + '#sct_ct li{width:auto;float:none;padding:3px}',
    M + '#sct_ct ul li a{padding:0 13px;line-height:32px;border:1px solid #dfe4ee;border-radius:999px;background:#fff;color:#374151}',
    M + '#sct_ct ul li a.sct_here{background:' + GRAD + ';border-color:transparent;color:#fff}',
    M + '.pg_best .ic_best{background:' + GRAD + '}',
    M + '.pageing .btn_lsmall.grey{background:' + GRAD + ';border-color:transparent}',
    /* 상세 */
    M + '.sp_wrap .subject{font-size:21px}',
    M + '.sp_btn a.btn_large{height:54px;line-height:52px;font-size:16px}',
    M + '.sp_btn a.wset{line-height:54px}',
    M + '.sp_tab nav li{position:relative}',
    M + '.sp_tab nav li.active:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:' + GRAD + '}',
    M + '#wg-buybar{bottom:calc(58px + env(safe-area-inset-bottom));transform:translateY(140%);z-index:7990;padding:0 10px 8px}',
    M + '#wg-buybar .wg-bb-in{gap:8px;padding:8px;border-radius:18px;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(7,31,87,.24)}',
    M + '#wg-buybar img,' + M + '#wg-buybar .wg-bb-t{display:none}',
    M + '#wg-buybar .wg-bb-p{flex:1;min-width:0;padding-left:6px;white-space:nowrap;overflow:hidden;font-size:11px}',
    M + '#wg-buybar .wg-bb-p b{font-size:16px;margin-left:3px}',
    M + '#wg-buybar button{height:44px;padding:0 16px;font-size:14px}',
    /* 하단 바 */
    M + '.ft_navi li a{transition:transform .15s}',
    M + '.ft_navi li a:active{transform:scale(.95)}',
    M + '.btn_top,' + M + '.btn_bottom{transition:transform .2s}',
    M + '.btn_top:active,' + M + '.btn_bottom:active{transform:scale(.9)}'
  ];

  /* PC 상단 좌측 전화번호: 이미지 대신 움직이는 코드 블록 (initCall) */
  if (THEME.callBlock !== false) pc = pc.concat([
    '@keyframes wgRing{0%,55%,100%{transform:rotate(0)}5%,15%,25%,35%,45%{transform:rotate(-15deg)}10%,20%,30%,40%{transform:rotate(15deg)}}',
    '@keyframes wgRipple{0%{transform:scale(1);opacity:.75}70%,100%{transform:scale(1.75);opacity:0}}',
    '@keyframes wgDigit{0%,16%,100%{transform:none;color:var(--wg-ink)}6%{transform:translateY(-10px) scale(1.14);color:var(--wg-blue)}11%{transform:translateY(2px);color:var(--wg-navy)}}',
    P + '#hd_inner .hd_lbn>a[href^="tel:"],' + P + '.hd_lbn .wg-call-orig{display:none}',
    P + '.wg-call{display:inline-grid;grid-template-columns:auto 1fr;column-gap:14px;row-gap:6px;align-items:center;width:264px;text-align:right;font-family:var(--wg-font)}',
    P + '.wg-call a{text-decoration:none!important;color:inherit}',
    P + '.wg-call-ic{position:relative;display:flex;align-items:center;justify-content:center;width:58px;height:58px;margin-left:4px;border-radius:50%;background:linear-gradient(135deg,#ffd54a,#ff9a1a);color:#fff!important;box-shadow:0 8px 18px rgba(255,154,26,.42);transition:transform .25s cubic-bezier(.2,.7,.2,1)}',
    P + '.wg-call-ic:hover{transform:scale(1.08)}',
    P + '.wg-call-ic svg{width:29px;height:29px;fill:currentColor;transform-origin:50% 50%;animation:wgRing 3.5s ease-in-out infinite}',
    P + '.wg-call-ic:before,' + P + '.wg-call-ic:after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;border-radius:50%;border:2px solid #ffb800;pointer-events:none;animation:wgRipple 3.5s ease-out infinite}',
    P + '.wg-call-ic:after{animation-delay:.6s}',
    P + '.wg-call-sub{font-size:13px;line-height:1.3;color:#4b5563;letter-spacing:.2px}',
    P + '.wg-call-sub a{display:block;letter-spacing:.6px;transition:color .15s}',
    P + '.wg-call-sub a:hover{color:var(--wg-blue)}',
    P + '.wg-call-lb{margin-top:3px;font-size:18px;font-weight:700;line-height:1.25;letter-spacing:-.4px;color:var(--wg-ink)}',
    P + '.wg-call-lb b{font-weight:700;color:var(--wg-navy)}',
    P + '.wg-call-no{grid-column:1 / -1;display:block;font-size:36px;font-weight:800;line-height:1.1;letter-spacing:-1.3px;white-space:nowrap;color:var(--wg-ink)}',
    P + '.wg-call-no span{display:inline-block;animation:wgDigit 3.5s ease-in-out infinite}'
  ]);

  /* 판촉 주문 박스: 수량 → 받을 날짜 → 옵션 → 주문 */
  if (THEME.promoOrder !== false) common = common.concat([
    'html.wg .wg-hide{display:none!important}',
    'html.wg .wg-step-h{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 0 12px;font-family:var(--wg-font);font-size:16px;font-weight:800;letter-spacing:-.4px;color:var(--wg-ink)}',
    'html.wg .wg-step-h b{flex:none;width:23px;height:23px;border-radius:50%;background:' + GRAD + ';color:#fff;font-size:12px;font-weight:800;line-height:23px;text-align:center}',
    'html.wg .wg-step-h small{font-size:12.5px;font-weight:500;color:var(--wg-sub);letter-spacing:-.2px}',
    'html.wg .wg-chips{display:flex;flex-wrap:wrap;gap:6px}',
    'html.wg .wg-chip{display:inline-flex;align-items:center;box-sizing:border-box;user-select:none;height:36px;padding:0 14px;border:1.5px solid #dfe4ee;border-radius:999px;background:#fff;color:#374151;font-family:var(--wg-font);font-size:13px;font-weight:600;letter-spacing:-.2px;cursor:pointer;transition:background-color .15s,border-color .15s,color .15s}',
    'html.wg .wg-chip:hover{border-color:var(--wg-navy);color:var(--wg-navy);background:#f5f8ff}',
    'html.wg .wg-chip.on{background:var(--wg-navy);border-color:var(--wg-navy);color:#fff}',
    'html.wg .wg-chip.off,html.wg .wg-chip.off:hover{opacity:.38;cursor:not-allowed;text-decoration:line-through;background:#fff;border-color:#dfe4ee;color:#374151}',
    'html.wg .wg-qty-chips{margin-top:10px}',
    'html.wg .wg-date input[type=date]{height:42px;min-width:180px;padding:0 12px;box-sizing:border-box;border:1.5px solid #dfe4ee;border-radius:10px;background:#fff;color:var(--wg-ink);font-family:var(--wg-font);font-size:15px;font-weight:600}',
    'html.wg .wg-date-msg{margin-top:10px;padding:11px 14px;border-radius:10px;font-size:13px;line-height:1.6;word-break:keep-all;background:var(--wg-bg);color:#4b5563}',
    'html.wg .wg-date-msg b{font-weight:800}',
    'html.wg .wg-date-msg.ok{background:#ecfdf3;color:#0f6b3a}',
    'html.wg .wg-date-msg.warn{background:#fff7e6;color:#8a5a00}',
    'html.wg .wg-date-msg.no{background:#fff1f0;color:#b42318}',
    'html.wg .wg-assure{margin:10px 2px 0;font-family:var(--wg-font);font-size:13px;font-weight:600;line-height:1.5;color:#1f7a4d;word-break:keep-all}',
    'html.wg .wg-flow{margin:36px 0 0;padding:24px 26px;border-radius:18px;background:var(--wg-bg);font-family:var(--wg-font)}',
    'html.wg .wg-flow h4{margin:0 0 14px;font-size:17px;font-weight:800;letter-spacing:-.4px;color:var(--wg-ink)}',
    'html.wg .wg-flow ol{display:flex;gap:10px;margin:0;padding:0;list-style:none;overflow:visible}',
    'html.wg .wg-flow li{flex:1 1 0;min-width:0;padding:16px 12px;border-radius:14px;background:#fff;text-align:center;list-style:none;overflow:visible}',
    'html.wg .wg-flow li i{display:block;width:26px;height:26px;margin:0 auto 8px;border-radius:50%;background:' + GRAD + ';color:#fff;font-size:12px;font-style:normal;font-weight:800;line-height:26px}',
    'html.wg .wg-flow li b{display:block;font-size:14.5px;font-weight:700;letter-spacing:-.3px;color:var(--wg-ink)}',
    'html.wg .wg-flow li span{display:block;margin-top:4px;font-size:12px;line-height:1.45;color:var(--wg-sub);word-break:keep-all}',
    P + '.wg-ord .vi_txt_li.wg-step{padding:18px 0}',
    P + '.wg-ord .wg-step-qty dl dt{display:none}',
    P + '.wg-ord .wg-step-qty dl dd{width:100%;padding:0 4px}',
    P + '.wg-ord li.wg-step>.wg-step-h,' + P + '.wg-ord li.wg-opt-h{padding:0 4px}',
    P + '.wg-ord li.wg-opt-h{padding-top:18px}',
    P + '.wg-ord li.wg-opt-h .wg-step-h{margin-bottom:0}',
    P + '.wg-ord .wg-date-body{padding:0 4px}',
    P + '.wg-ord .vi_btn{display:flex;flex-wrap:wrap;gap:8px}',
    P + '.wg-ord .vi_btn span{display:block;flex:1 1 0;min-width:0;padding:0!important}',
    P + '.wg-ord .vi_btn span:first-child{flex:0 0 100%}',
    P + '.wg-ord .vi_btn span:first-child a.btn_medium{height:62px;line-height:62px;font-size:18px;letter-spacing:-.4px}',
    P + '.wg-ord .vi_btn span:not(:first-child) a.btn_medium{height:48px;line-height:46px;font-size:14px}',
    M + '.wg-ord .wg-step-h{font-size:15.5px}',
    M + '.wg-ord .wg-box{padding:16px 12px;border-top:1px solid #eef0f4;background:#fff}',
    M + '.wg-ord .wg-qty-chips{clear:both;padding-top:10px}',
    M + '.wg-ord .wg-date input[type=date]{width:100%}',
    M + '.wg-ord .sp_btn span:first-child{width:99%}',
    M + '.wg-ord .sp_btn span:first-child a.btn_large{height:58px;line-height:58px;font-size:17px}',
    M + '.wg-assure{clear:both;padding:10px 4px 0;margin:0;text-align:center}',
    M + '.wg-flow{margin:18px 12px 0;padding:18px 14px}',
    M + '.wg-flow ol{flex-wrap:wrap;gap:8px}',
    M + '.wg-flow li{flex:1 1 calc(50% - 4px)}'
  ]);

  /* 채널톡 채팅 상담: 띄우는 버튼, 상품페이지 상담 버튼 */
  if (THEME.chat !== false) common = common.concat([
    '#wg-chat{position:fixed;z-index:1980;display:flex;align-items:center;justify-content:center;width:58px;height:58px;padding:0;border:0;border-radius:50%;background:' + GRAD + ';color:#fff;cursor:pointer;box-shadow:0 10px 24px rgba(29,79,216,.42);transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s}',
    '#wg-chat:hover{transform:translateY(-3px) scale(1.06);box-shadow:0 16px 30px rgba(29,79,216,.5)}',
    '#wg-chat svg,.wg-chat-cta svg,#wg-buybar .wg-bb-chat svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '#wg-chat svg{width:28px;height:28px}',
    '#wg-chat i{position:absolute;top:-3px;right:-3px;min-width:21px;height:21px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#ff3b30;color:#fff;font:700 11px/21px var(--wg-font);text-align:center;display:none}',
    'html.wg-pc #wg-chat{right:22px;bottom:156px}',
    'html.wg-m #wg-chat{left:12px;bottom:calc(68px + env(safe-area-inset-bottom));width:50px;height:50px;z-index:7980}',
    'html.wg-m #wg-chat svg{width:24px;height:24px}',
    'html.wg-m.wg-view #wg-chat{bottom:calc(138px + env(safe-area-inset-bottom))}',
    'html.wg .wg-chat-cta{display:flex;align-items:center;justify-content:center;gap:10px;height:54px;margin-top:10px;box-sizing:border-box;border:1.5px solid #cfd9f3;border-radius:12px;background:#f5f8ff;color:var(--wg-navy);font-family:var(--wg-font);font-size:15px;font-weight:700;letter-spacing:-.3px;cursor:pointer;text-decoration:none!important;transition:background-color .2s,border-color .2s,transform .2s,box-shadow .2s}',
    'html.wg .wg-chat-cta:hover{background:#eaf0ff;border-color:var(--wg-navy);transform:translateY(-2px);box-shadow:0 10px 22px rgba(10,44,120,.14)}',
    'html.wg .wg-chat-cta svg{width:22px;height:22px}',
    'html.wg .wg-chat-cta small{font-size:12.5px;font-weight:500;color:#6b7280;letter-spacing:-.2px}',
    'html.wg-m .wg-chat-cta{clear:both;margin:8px .5% 0;height:52px}',
    'html.wg-m .wg-chat-cta small{display:none}',
    '#wg-buybar .wg-bb-chat{display:inline-flex;align-items:center;gap:6px;padding:0 16px;background:#f5f8ff;border:1.5px solid #cfd9f3;color:var(--wg-navy)}',
    '#wg-buybar .wg-bb-chat svg{width:19px;height:19px}',
    'html.wg-m #wg-buybar .wg-bb-chat{width:44px;padding:0;justify-content:center}',
    'html.wg-m #wg-buybar .wg-bb-chat span{display:none}'
  ]);

  /* 둥근 표: 표는 안쪽 칸을 모서리 모양대로 자르지 못하므로, 네 귀퉁이 칸 자체를 둥글게 깎습니다 */
  (function () {
    var T = [P + '.vi_txt_bx .tbl_frm01 table', P + '.tbl_frm03 table', M + '.sp_wrap .sit_frm01 table'];
    var C = [[':first-child>:first-child', 'top-left'], [':first-child>:last-child', 'top-right'], [':last-child>:first-child', 'bottom-left'], [':last-child>:last-child', 'bottom-right']];
    var rules = [];
    T.forEach(function (t) { C.forEach(function (c) { rules.push(t + '>tbody>tr' + c[0] + '{border-' + c[1] + '-radius:11px}'); }); });
    common = common.concat(rules);
  })();

  /* PC·모바일 공통으로 쓰는 SNS 링크 스타일 */
  common = common.concat([
    'html.wg .wg-sns{display:flex;gap:8px;margin-top:14px;padding:2px 0 4px}',
    'html.wg .wg-sns-a{display:inline-flex;align-items:center;gap:7px;text-decoration:none!important;transition:background .2s,color .2s,border-color .2s,transform .2s,box-shadow .2s}',
    'html.wg .wg-sns-a svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    'html.wg .wg-sns .wg-sns-a{height:36px;padding:0 15px 0 12px;border:1px solid #dfe4ee;border-radius:999px;background:#fff;color:#374151;font-size:13px;font-weight:600;letter-spacing:-.3px}',
    'html.wg .wg-sns .wg-sns-a:hover{color:#fff;border-color:transparent;transform:translateY(-2px)}',
    'html.wg .wg-sns-insta:hover{background:linear-gradient(45deg,#f58529,#dd2a7b 55%,#8134af);box-shadow:0 8px 18px rgba(221,42,123,.3)}',
    'html.wg .wg-sns-blog:hover{background:#03c75a;box-shadow:0 8px 18px rgba(3,199,90,.3)}',
    M + '.wg-sns{justify-content:center;margin:0;padding:16px 0 4px}',
    P + '#tnb_inner .tnb_ul li.wg-sns-top{padding:0 0 0 12px;height:38px;display:flex;align-items:center;gap:6px}',
    P + '#tnb_inner .tnb_ul li.wg-sns-top a{display:flex;align-items:center;width:26px;height:26px;padding:0;line-height:1;justify-content:center;border-radius:50%;background:#eef1f6;color:#5b6475}',
    P + '#tnb_inner .tnb_ul li.wg-sns-top a svg{width:15px;height:15px}',
    P + '#tnb_inner .tnb_ul li.wg-sns-top a:hover{color:#fff;transform:translateY(-1px)}'
  ]);

  if (THEME.dynamic !== false) {
    common = common.concat(dynCommon);
    pc = pc.concat(dynPc);
    mo = mo.concat(dynMo);
  }

  /* ----------------------------------------------------------------- 동작 */
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  function initProgress() {
    var bar = doc.createElement('div');
    bar.id = 'wg-progress';
    doc.body.appendChild(bar);
    var tick = false;
    function upd() {
      tick = false;
      var max = root.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, (window.pageYOffset || 0) / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* 화면 아래쪽에 있는 요소만 숨겼다가 스크롤로 보일 때 등장시킵니다. */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var sel = isMobile
      ? '.pr_desc li,.mtit,.mtit2,.mbm_bn01 li,.mbm_bn02 li,.eve_li li,.pr_slide,.pg_best,.pg_best2'
      : '.pr_desc li,.pg_best dl,.mtit,.con_bn01,.con_bn02,.mdpick,.cate_pick,.vi_rel,.m_brand,.ft_cs';
    var vh = window.innerHeight, vw = window.innerWidth || 1;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.className += ' wg-in';
        io.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    $all(sel).forEach(function (el) {
      if (el.parentNode && el.parentNode.closest && el.parentNode.closest('.slick-slider,.slick-track,.swiper')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 || (!r.width && !r.height)) return; // 이미 보이는 건 그대로 둠
      el.style.transitionDelay = Math.round(Math.max(0, r.left) / vw * 320) + 'ms';
      el.className += ' wg-rv';
      io.observe(el);
    });
  }

  /* PC 상세: 이미지에 마우스를 올리면 그 위치를 확대 */
  function initZoom() {
    var box = doc.querySelector('.vi_img_bx .bimg');
    var img = box && box.querySelector('img');
    if (!img) return;
    box.addEventListener('mousemove', function (e) {
      var r = box.getBoundingClientRect();
      img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
      if (box.className.indexOf('wg-zoom') < 0) box.className += ' wg-zoom';
    });
    box.addEventListener('mouseleave', function () { box.className = box.className.replace(/\s*wg-zoom/g, ''); });
  }

  /* 상세: 구매 버튼이 화면 밖으로 나가면 따라다니는 구매 바 표시 (원래 버튼을 대신 눌러줌) */
  function initBuyBar() {
    var wrap = doc.querySelector(isMobile ? '.sp_btn' : '.vi_btn');
    if (!wrap) return;
    var buy = wrap.querySelector('a.wset'), cart = wrap.querySelector('a.vi_btn1');
    if (!buy) return;
    var titEl = doc.querySelector(isMobile ? '.sp_wrap .subject' : '.vi_txt_bx .tit');
    var title = '';
    if (titEl) {
      for (var n = titEl.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) title += n.nodeValue;
      title = title.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    }
    var thumb = doc.querySelector(isMobile ? '.sp_wrap img' : '.vi_img_bx .bimg img');
    var bar = doc.createElement('div');
    bar.id = 'wg-buybar';
    var inner = doc.createElement('div');
    inner.className = 'wg-bb-in';
    if (thumb && thumb.src) { var im = doc.createElement('img'); im.src = thumb.src; im.alt = ''; inner.appendChild(im); }
    var t = doc.createElement('div'); t.className = 'wg-bb-t'; t.appendChild(doc.createTextNode(title)); inner.appendChild(t);
    var p = doc.createElement('div'); p.className = 'wg-bb-p'; inner.appendChild(p);
    function btn(cls, label, target) {
      if (!target) return;
      var b = doc.createElement('button');
      b.type = 'button'; b.className = cls; b.appendChild(doc.createTextNode(label));
      b.addEventListener('click', function () { target.click(); });
      inner.appendChild(b);
    }
    if (chatOn()) {
      var cb = doc.createElement('button');
      cb.type = 'button'; cb.className = 'wg-bb-chat';
      cb.setAttribute('aria-label', '채팅 상담');
      cb.innerHTML = CHAT_ICON + '<span>상담</span>';
      cb.addEventListener('click', function () { openChat(); });
      inner.appendChild(cb);
    }
    btn('wg-bb-cart', '장바구니', cart);
    btn('wg-bb-buy', '바로구매', buy);
    bar.appendChild(inner);
    doc.body.appendChild(bar);

    var amt = doc.getElementById('sit_amt'), last = null;
    function price() {
      var v = amt ? String(amt.value || '').replace(/^\s+|\s+$/g, '') : '';
      if (v === last) return;
      last = v;
      p.innerHTML = '';
      if (v && v !== '0') {
        p.appendChild(doc.createTextNode('총 합계'));
        var b = doc.createElement('b'); b.appendChild(doc.createTextNode(v)); p.appendChild(b);
        p.appendChild(doc.createTextNode('원'));
      }
    }
    var tick = false;
    function upd() {
      tick = false;
      var r = wrap.getBoundingClientRect();
      var show = isMobile ? (r.bottom < 0 || r.top > window.innerHeight) : r.bottom < 60;
      if (show) price();
      var on = bar.className.indexOf('on') >= 0;
      if (show !== on) bar.className = show ? 'on' : '';
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* 유의사항 팝업. 문구는 아래 NOTICE 만 고치면 됩니다. */
  var NOTICE = {
    title: '견적 요청 시 유의사항',
    lines: [
      '위고기프트는 <b>조금이라도 더 좋은 가격</b>을 드리기 위해 생산업체와 단가를 직접 조율하며, 견적 요청을 순차적으로 처리하고 있습니다.',
      '이 과정 때문에 <b>견적 회신이 다소 늦어질 수 있는 점</b> 너그러이 양해 부탁드립니다.'
    ],
    note: '급하신 경우 <a href="tel:010-2849-5945">010-2849-5945</a> 또는 카카오톡으로 연락 주시면 먼저 안내해 드리겠습니다.'
  };
  /* 마침표 뒤에 문장이 이어지면 줄을 바꿉니다. */
  function brk(t) { return t.replace(/([.!?])\s+(?=[^\s<])/g, '$1<br>'); }

  /* SNS 링크: PC 는 상단 유틸바 + 하단 회사정보, 모바일은 하단 메뉴 아래 */
  var SNS = [
    { key: 'insta', label: '인스타그램', url: 'https://www.instagram.com/wego.gift/',
      icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>' },
    { key: 'blog', label: '블로그', url: 'https://blog.naver.com/wegogift',
      icon: '<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5l-2 3-2-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7.5 9h9M7.5 12.5h5.5"/>' }
  ];
  function snsLink(s, withLabel) {
    var a = doc.createElement('a');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
    a.className = 'wg-sns-a wg-sns-' + s.key;
    a.title = '위고기프트 ' + s.label;
    a.setAttribute('aria-label', '위고기프트 ' + s.label);
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + s.icon + '</svg>';
    if (withLabel) { var sp = doc.createElement('span'); sp.appendChild(doc.createTextNode(s.label)); a.appendChild(sp); }
    return a;
  }
  function initSns() {
    if (doc.querySelector('.wg-sns')) return;
    var row = doc.createElement('div');
    row.className = 'wg-sns';
    SNS.forEach(function (s) { row.appendChild(snsLink(s, true)); });
    if (isMobile) {
      var menu = doc.querySelector('#ft .ft_menu');
      if (menu && menu.parentNode) menu.parentNode.insertBefore(row, menu.nextSibling);
      return;
    }
    var co = doc.querySelector('#ft .company li');
    if (co) co.appendChild(row);
    var top = doc.querySelector('#tnb_inner .tnb_ul');
    if (top) {
      var li = doc.createElement('li');
      li.className = 'wg-sns-top';
      SNS.forEach(function (s) { li.appendChild(snsLink(s, false)); });
      top.appendChild(li);
    }
  }
  function openNotice() {
    if (doc.getElementById('wg-modal')) return;
    var prev = doc.activeElement;
    var m = doc.createElement('div');
    m.id = 'wg-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="wg-md"><button type="button" class="wg-md-x" aria-label="닫기">&times;</button>' +
      '<div class="wg-md-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l10 18H2zM12 10v5M12 18v.01"/></svg></div>' +
      '<h3>' + NOTICE.title + '</h3>' +
      NOTICE.lines.map(function (t) { return '<p>' + brk(t) + '</p>'; }).join('') +
      '<p class="wg-md-note">' + brk(NOTICE.note) + '</p>' +
      '<button type="button" class="wg-md-ok">확인</button></div>';
    function close() {
      doc.removeEventListener('keydown', onKey);
      m.className = '';
      setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); }, 260);
      if (prev && prev.focus) { try { prev.focus(); } catch (e) {} }
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Esc') close(); }
    m.addEventListener('click', function (e) {
      var c = e.target.className || '';
      if (e.target === m || c === 'wg-md-x' || c === 'wg-md-ok') close();
    });
    doc.addEventListener('keydown', onKey);
    doc.body.appendChild(m);
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.className = 'on'; }); });
    var ok = m.querySelector('.wg-md-ok');
    if (ok) ok.focus();
  }

  /* PC 하단 고객서비스: 링크 주소로 항목을 알아내 아이콘 타일로 바꿉니다.
   * 모르는 항목은 원래 이미지를 그대로 둡니다. */
  function initSvcTiles() {
    var I = {
      join: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7M19 8v6M16 11h6"/>',
      edit: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7 1 0 2 .2 2.9 .6M14.5 20.5l.8-3.3 5.2-5.2 2.5 2.5-5.2 5.2z"/>',
      notice: '<path d="M3 10v4h3l6 4V6L6 10H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
      qna: '<path d="M4 5h16v11H9l-5 4zM8.5 9.5h7M8.5 12.5h4"/>',
      faq: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 5 0c0 1.7-2.5 2-2.5 4M12 17v.01"/>',
      note: '<path d="M12 3l10 18H2zM12 10v5M12 18v.01"/>'
    };
    var MAP = [
      [/register_mod/, 'edit', '정보변경'],
      [/register\.php/, 'join', '회원가입'],
      [/boardid=13/, 'notice', '공지사항'],
      [/qna_list/, 'qna', 'Q&A'],
      [/faq/, 'faq', 'FAQ']
    ];
    $all('.ft_cs .cs_svc ul li').forEach(function (li) {
      if (li.className.indexOf('wg-svc') >= 0) return;
      var a = li.querySelector('a'), hit = null;
      if (a) {
        var href = a.getAttribute('href') || '';
        for (var i = 0; i < MAP.length; i++) if (MAP[i][0].test(href)) { hit = MAP[i]; break; }
        if (!hit) return;
      } else {
        hit = [null, 'note', '유의사항'];
      }
      var box = a || doc.createElement('div');
      var svg = '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[hit[1]] + '</svg>';
      var wrap = doc.createElement('span');
      wrap.style.display = 'contents';
      wrap.innerHTML = svg + '<span></span>';
      wrap.lastChild.appendChild(doc.createTextNode(hit[2]));
      while (wrap.firstChild) box.appendChild(wrap.firstChild);
      box.className += ' wg-svc-t';
      if (!a) {
        box.setAttribute('role', 'button');
        box.setAttribute('tabindex', '0');
        box.addEventListener('click', openNotice);
        box.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openNotice(); }
        });
        li.appendChild(box);
      }
      li.className += ' wg-svc';
    });
  }

  /* PC 상단 좌측 전화번호 배너를 코드로 다시 그립니다. 번호는 CALL 만 고치면 됩니다. */
  var CALL = { main: '010.2849.5945', direct: '070.4509.2513', directLabel: '다이렉트콜', label: ['친절상담', '대표번호'] };
  function initCall() {
    if (THEME.callBlock === false) return true;
    var inner = doc.getElementById('hd_inner');
    if (!inner) return false; // 아직 헤더가 그려지기 전
    var cell = inner.querySelector('.hd_lbn');
    if (!cell) {
      /* 관리자에서 배너를 지워 칸 자체가 없으면 새로 만듭니다 (검색 영역이 나온 뒤에만 판단) */
      if (!doc.getElementById('hd_sch')) return false;
      cell = doc.createElement('div');
      cell.className = 'hd_lbn';
      inner.insertBefore(cell, inner.firstChild);
    }
    if (cell.querySelector('.wg-call')) return true;
    var orig = cell.querySelector('a[href^="tel:"]');
    /* 전화 배너가 아닌 다른 배너(링크·이미지)가 들어 있으면 건드리지 않음 */
    if (!orig && cell.querySelector('a,img')) return true;
    /* 칸이 비어 보여도 아직 내용이 읽히는 중일 수 있으니, 다음 영역이 나올 때까지 기다림 */
    if (!orig && doc.readyState === 'loading' && !doc.getElementById('hd_sch')) return false;
    function tel(n) { return 'tel:' + n.replace(/[^0-9]/g, ''); }
    var box = doc.createElement('div');
    box.className = 'wg-call';
    box.innerHTML =
      '<a class="wg-call-ic" aria-label="전화 걸기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>' +
      '<div><div class="wg-call-sub"></div><div class="wg-call-lb"></div></div>' +
      '<a class="wg-call-no"></a>';
    box.querySelector('.wg-call-ic').href = tel(CALL.main);
    var sub = box.querySelector('.wg-call-sub');
    sub.appendChild(doc.createTextNode(CALL.directLabel));
    var d = doc.createElement('a'); d.href = tel(CALL.direct); d.appendChild(doc.createTextNode(CALL.direct)); sub.appendChild(d);
    var lb = box.querySelector('.wg-call-lb');
    var b = doc.createElement('b'); b.appendChild(doc.createTextNode(CALL.label[0])); lb.appendChild(b);
    lb.appendChild(doc.createTextNode(' ' + CALL.label[1]));
    var no = box.querySelector('.wg-call-no');
    no.href = tel(CALL.main);
    no.setAttribute('aria-label', CALL.main);
    for (var i = 0; i < CALL.main.length; i++) {
      var sp = doc.createElement('span');
      sp.setAttribute('aria-hidden', 'true');
      sp.style.animationDelay = (i * 0.07).toFixed(2) + 's';
      sp.appendChild(doc.createTextNode(CALL.main.charAt(i)));
      no.appendChild(sp);
    }
    if (orig) orig.className += ' wg-call-orig';
    cell.appendChild(box);
    return true;
  }
  /* 헤더가 그려지는 즉시 실행해서 원래 이미지가 잠깐 보였다 바뀌는 일을 없앱니다 */
  function initCallEarly() {
    var tries = 0;
    (function tick() {
      var done = false;
      try { done = initCall(); } catch (e) { done = true; }
      if (done || ++tries > 600) return;
      if (doc.readyState !== 'loading') { try { initCall(); } catch (e) {} return; }
      (window.requestAnimationFrame || setTimeout)(tick, 16);
    })();
  }

  /* ---------------------------------------------------------- 채널톡 채팅 상담
   * 상품페이지에서 상담을 열면 상품코드·상품명·수량·옵션·합계·주소가
   * 입력란에 미리 채워집니다. 고객이 전송을 눌러야 실제로 보내집니다. */
  var CHAT = { pluginKey: 'eb9ae76b-c7c2-4666-9e9a-d3f80f00451c' };
  var CHAT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 10h8M8 13.5h5"/></svg>';
  function chatOn() { return THEME.chat !== false && !!CHAT.pluginKey; }
  function txt(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') : ''; }
  function ownText(el) {
    var t = '';
    if (el) for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) t += n.nodeValue;
    return t.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
  }
  function productInfo() {
    if (page !== 'view') return null;
    var name = ownText(doc.querySelector(isMobile ? '.sp_wrap .subject' : '.vi_txt_bx .tit'));
    var code = txt(doc.querySelector('.tit_op .pr_code'));
    if (!name && !code) return null;
    var qty = doc.getElementById('ct_qty'), amt = doc.getElementById('sit_amt');
    var opts = [];
    $all('select.sel_option').forEach(function (sel) {
      if (!sel.value) return;
      var o = sel.options[sel.selectedIndex];
      var box = sel.closest ? sel.closest(isMobile ? 'ul' : 'dl') : null;
      var label = box ? ownText(box.querySelector(isMobile ? '.tlst' : 'dt')) : '';
      opts.push((label ? label + ': ' : '') + txt(o));
    });
    return {
      code: code, name: name,
      qty: qty ? String(qty.value || '') : '',
      total: amt && amt.value && amt.value !== '0' ? String(amt.value) : '',
      opts: opts,
      need: (typeof getNeed === 'function' ? getNeed() : ''),
      url: location.href.split('#')[0]
    };
  }
  function openChat() {
    if (!window.ChannelIO) return;
    var p = productInfo();
    if (!p) { window.ChannelIO('showMessenger'); return; }
    var line2 = [];
    if (p.qty) line2.push('수량 ' + p.qty + '개');
    if (p.opts.length) line2.push(p.opts.join(', '));
    if (p.total) line2.push('총 ' + p.total + '원(부가세 포함)');
    if (p.need) line2.push('희망 수령일 ' + p.need);
    var msg = (p.code ? '[' + p.code + '] ' : '') + p.name + ' 문의드립니다.' +
      (line2.length ? '\n' + line2.join(' / ') : '') + '\n' + p.url;
    window.ChannelIO('openChat', undefined, msg);
  }
  function initChat() {
    if (!chatOn() || doc.getElementById('wg-chat')) return;
    var w = window;
    if (!w.ChannelIO) {
      /* 채널톡 공식 로더 */
      var ch = function () { ch.c(arguments); };
      ch.q = []; ch.c = function (args) { ch.q.push(args); };
      w.ChannelIO = ch;
      var s = doc.createElement('script');
      s.type = 'text/javascript'; s.async = true;
      s.src = 'https://cdn.channel.io/plugin/ch-plugin-web.js';
      (doc.head || root).appendChild(s);
      w.ChannelIOInitialized = true;
      w.ChannelIO('boot', { pluginKey: CHAT.pluginKey, hideChannelButtonOnBoot: true, language: 'ko' });
    }
    var b = doc.createElement('button');
    b.type = 'button'; b.id = 'wg-chat';
    b.setAttribute('aria-label', '채팅 상담');
    b.title = '채팅 상담';
    b.innerHTML = CHAT_ICON + '<i></i>';
    b.addEventListener('click', openChat);
    doc.body.appendChild(b);
    var badge = b.lastChild;
    try {
      w.ChannelIO('onBadgeChanged', function (unread) {
        var n = +unread || 0;
        badge.style.display = n > 0 ? 'block' : 'none';
        badge.textContent = n > 99 ? '99+' : String(n);
      });
    } catch (e) {}
    /* 상품페이지: 구매 버튼 아래에 상담 버튼 */
    var wrap = doc.querySelector(isMobile ? '.sp_btn' : '.vi_btn');
    if (page === 'view' && wrap && !doc.querySelector('.wg-chat-cta')) {
      var a = doc.createElement('a');
      a.href = '#'; a.className = 'wg-chat-cta';
      a.setAttribute('role', 'button');
      a.innerHTML = CHAT_ICON + '<span>채팅으로 바로 상담하기</span><small>보고 계신 상품 정보가 함께 전달됩니다</small>';
      a.addEventListener('click', function (e) { e.preventDefault(); openChat(); });
      if (isMobile) wrap.appendChild(a);
      else if (wrap.parentNode) wrap.parentNode.insertBefore(a, wrap.nextSibling);
    }
  }

  /* ------------------------------------------------------- 판촉 주문 박스
   * 기존 주문 폼(수량 입력, 옵션 select, 금액 계산)은 그대로 두고 그 위에
   * 고르기 쉬운 화면을 얹습니다. 값은 항상 원래 입력칸에 넣고 사이트 자체
   * 계산 함수를 그대로 실행시키므로 주문·장바구니 동작은 바뀌지 않습니다. */
  var ORDER = {
    prodDays: 5,     // 상품 정보에 제작기간이 없을 때 쓰는 기본 제작일(영업일)
    proofDays: 1,    // 결제 후 시안이 나오기까지(영업일)
    shipDays: 2,     // 출고 후 도착까지(영업일)
    holidays: [],    // 쉬는 날 'YYYY-MM-DD'
    assure: '결제 후 시안을 보내드려요. 승인 전에는 제작하지 않습니다.',
    flowTitle: '주문하면 이렇게 진행돼요'
  };
  var WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function kdate(d) { return (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + WEEK[d.getDay()] + ')'; }
  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function isOff(d) { var w = d.getDay(); return w === 0 || w === 6 || ORDER.holidays.indexOf(ymd(d)) >= 0; }
  function shiftBiz(d, n) {
    var x = new Date(d.getTime()), step = n < 0 ? -1 : 1, left = Math.abs(n);
    while (left > 0) { x.setDate(x.getDate() + step); if (!isOff(x)) left--; }
    return x;
  }
  function numOf(t) { var n = parseInt(String(t).replace(/[^0-9]/g, ''), 10); return isNaN(n) ? 0 : n; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function productId() { var m = /[?&](index_no|gs_id)=(\d+)/.exec(location.search); return m ? m[2] : ''; }
  function specValue(label) {
    var rows = $all(isMobile ? '#v1 table tr' : '.tbl_frm03 table tr'), i, c;
    for (i = 0; i < rows.length; i++) {
      c = rows[i].children;
      if (c.length >= 2 && txt(c[0]).replace(/\s/g, '') === label) return txt(c[1]);
    }
    return '';
  }
  function leadDays() {
    var m = specValue('제작기간').match(/\d+/g), max = 0, i;
    if (m) for (i = 0; i < m.length; i++) max = Math.max(max, +m[i]);
    return max > 0 && max <= 60 ? max : ORDER.prodDays;
  }
  function qtyTiers() {
    var rows = $all(isMobile ? '.sp_wrap .sit_frm01 table tr' : '.vi_txt_bx .tbl_frm01 table tr'), out = [], i, j, c, n;
    for (i = 0; i < rows.length && !out.length; i++) {
      c = rows[i].children;
      if (!c.length || !/수량/.test(txt(c[0]).replace(/[\s\u3000]/g, ''))) continue;
      for (j = 1; j < c.length; j++) { n = numOf(txt(c[j])); if (n > 0) out.push(n); }
    }
    return out.slice(0, 8);
  }
  function needKey() { return 'wg_need_' + productId(); }
  function getNeed() { try { return localStorage.getItem(needKey()) || ''; } catch (e) { return ''; } }
  function setNeed(v, name) {
    try {
      if (v) { localStorage.setItem(needKey(), v); localStorage.setItem('wg_need_last', JSON.stringify({ date: v, name: name || '', t: Date.now() })); }
      else localStorage.removeItem(needKey());
    } catch (e) {}
  }
  function dateVerdict(v) {
    var lead = leadDays(), t = today0();
    var earliest = shiftBiz(t, ORDER.proofDays + lead + ORDER.shipDays);
    if (!v) return { cls: '', html: '행사일이나 받아야 하는 날짜를 넣으면 일정이 되는지 바로 알려드려요. 지금 주문하시면 가장 빠른 도착은 <b>' + kdate(earliest) + '</b>쯤이에요.' };
    var p = v.split('-'), need = new Date(+p[0], +p[1] - 1, +p[2]);
    var deadline = shiftBiz(need, -(lead + ORDER.shipDays));
    var first = shiftBiz(t, ORDER.proofDays);
    if (deadline.getTime() < t.getTime()) return { cls: 'no', html: '<b>' + kdate(need) + '</b>까지는 일반 일정으로 어려워요. 가장 빠른 도착은 <b>' + kdate(earliest) + '</b>쯤이에요. 급하시면 채팅이나 전화로 먼저 문의해 주세요.' };
    if (deadline.getTime() < first.getTime()) return { cls: 'warn', html: '<b>' + kdate(need) + '</b> 일정이 빠듯해요. 오늘 바로 주문하고 시안을 당일 승인해 주셔야 맞출 수 있어요. 주문 전에 채팅이나 전화로 확인해 주세요.' };
    return { cls: 'ok', html: '<b>' + kdate(need) + '</b>까지 받으실 수 있어요. <b>' + kdate(deadline) + '</b>까지만 시안을 승인해 주시면 돼요. (제작 ' + lead + '일 · 배송 ' + ORDER.shipDays + '일, 주말·공휴일 제외)' };
  }
  /* 사이트의 수량 스크립트가 주문 영역 안의 모든 button 클릭에 반응하므로 칩은 span 으로 만듭니다 */
  function chip(label, onPick) {
    var b = doc.createElement('span');
    b.className = 'wg-chip';
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.appendChild(doc.createTextNode(label));
    function go(e) {
      if (e) { e.preventDefault(); }
      if (b.className.indexOf('off') >= 0) return;
      onPick();
    }
    b.addEventListener('click', go);
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); });
    return b;
  }
  function stepHead(n, title, sub) {
    var h = doc.createElement('div');
    h.className = 'wg-step-h';
    h.innerHTML = '<b>' + n + '</b><span>' + esc(title) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : '');
    return h;
  }
  function initOrderBox() {
    var J = window.jQuery;
    var qty = doc.getElementById('ct_qty');
    var wrapBtn = doc.querySelector(isMobile ? '.sp_btn' : '.vi_btn');
    var scope = doc.querySelector(isMobile ? '.sp_wrap' : '.vi_txt_bx');
    if (!J || !qty || !wrapBtn || !scope || scope.className.indexOf('wg-ord') >= 0) return;
    var buy = wrapBtn.querySelector('a.wset');
    if (!buy) return;
    scope.className += ' wg-ord';
    var name = ownText(doc.querySelector(isMobile ? '.sp_wrap .subject' : '.vi_txt_bx .tit'));
    var step = 1, syncers = [];

    /* 1. 수량 */
    var qtyBox = isMobile ? (qty.closest ? qty.closest('.sp_tbox') : null) : (qty.closest ? qty.closest('li') : null);
    var tiers = qtyTiers();
    if (qtyBox) {
      qtyBox.className += ' wg-step wg-step-qty';
      qtyBox.insertBefore(stepHead(step++, '몇 개 필요하세요?', tiers.length ? '수량이 많을수록 단가가 내려가요' : ''), qtyBox.firstChild);
      if (tiers.length) {
        var qc = doc.createElement('div');
        qc.className = 'wg-chips wg-qty-chips';
        tiers.forEach(function (n) {
          var b = chip(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '개', function () { J(qty).val(n).trigger('keyup'); later(); });
          b.setAttribute('data-q', n);
          qc.appendChild(b);
        });
        var holder = isMobile ? qtyBox : (qtyBox.querySelector('dd') || qtyBox);
        var warn = holder.querySelector('.mart5');
        if (warn && warn.parentNode === holder) holder.insertBefore(qc, warn); else holder.appendChild(qc);
        syncers.push(function () {
          var cur = numOf(qty.value);
          $all('.wg-chip', qc).forEach(function (b) { b.className = 'wg-chip' + (+b.getAttribute('data-q') === cur ? ' on' : ''); });
        });
      }
    }

    /* 2. 받을 날짜 */
    var dateBox = doc.createElement(isMobile ? 'div' : 'li');
    dateBox.className = (isMobile ? 'wg-box' : 'vi_txt_li') + ' wg-step wg-date';
    dateBox.appendChild(stepHead(step++, '언제까지 받아야 하나요?', '선택 사항'));
    var body = doc.createElement('div');
    body.className = 'wg-date-body';
    var inp = doc.createElement('input');
    inp.type = 'date'; inp.min = ymd(today0()); inp.value = getNeed();
    inp.setAttribute('aria-label', '받아야 하는 날짜');
    var msg = doc.createElement('div');
    msg.className = 'wg-date-msg';
    body.appendChild(inp); body.appendChild(msg);
    dateBox.appendChild(body);
    function drawDate() {
      var v = /^\d{4}-\d{2}-\d{2}$/.test(inp.value) ? inp.value : '';
      var r = dateVerdict(v);
      msg.className = 'wg-date-msg' + (r.cls ? ' ' + r.cls : '');
      msg.innerHTML = r.html;
    }
    inp.addEventListener('change', function () { setNeed(/^\d{4}-\d{2}-\d{2}$/.test(inp.value) ? inp.value : '', name); drawDate(); });
    drawDate();
    var listRoot = doc.getElementById('option_set_list');
    if (isMobile) { if (listRoot && listRoot.parentNode) listRoot.parentNode.insertBefore(dateBox, listRoot.nextSibling); }
    else if (qtyBox && qtyBox.parentNode) qtyBox.parentNode.insertBefore(dateBox, qtyBox.nextSibling);

    /* 3. 옵션: 선택지가 적은 select 는 누르는 칩으로 */
    var sels = $all('select.sel_option', scope);
    if (sels.length) {
      var first = sels[0].closest ? sels[0].closest(isMobile ? '.sp_obox' : 'li') : null;
      if (first && first.parentNode) {
        var oh = doc.createElement(isMobile ? 'div' : 'li');
        oh.className = isMobile ? 'wg-box wg-opt-h' : 'wg-opt-h';
        oh.appendChild(stepHead(step++, '인쇄·포장 옵션', '필요한 것만 골라주세요'));
        first.parentNode.insertBefore(oh, first);
      }
      sels.forEach(function (sel) {
        if (sel.options.length < 2 || sel.options.length > 8) return;
        var box = doc.createElement('div');
        box.className = 'wg-chips wg-opt-chips';
        sel.parentNode.insertBefore(box, sel.nextSibling);
        sel.className += ' wg-hide';
        function draw() {
          box.innerHTML = '';
          for (var i = 0; i < sel.options.length; i++) (function (i) {
            var o = sel.options[i];
            var b = chip(!o.value ? '선택 안 함' : txt(o), function () { sel.selectedIndex = i; J(sel).trigger('change'); later(); });
            if (sel.selectedIndex === i) b.className += ' on';
            if (o.disabled) { b.className += ' off'; b.setAttribute('aria-disabled', 'true'); b.setAttribute('tabindex', '-1'); }
            box.appendChild(b);
          })(i);
        }
        var sig = '';
        syncers.push(function () {
          var now = sel.selectedIndex + '|';
          for (var i = 0; i < sel.options.length; i++) now += (sel.options[i].disabled ? 1 : 0) + sel.options[i].text + ';';
          if (now !== sig) { sig = now; draw(); }
        });
      });
    }

    /* 4. 주문 버튼: 총액을 버튼에 표시 */
    var amt = doc.getElementById('sit_amt'), lastLabel = '';
    syncers.push(function () {
      var v = amt ? String(amt.value || '').replace(/^\s+|\s+$/g, '') : '';
      var label = '바로 주문하기' + (v && v !== '0' ? ' · ' + v + '원' : '');
      if (label !== lastLabel) { lastLabel = label; buy.textContent = label; }
    });
    if (ORDER.assure && wrapBtn.parentNode) {
      var as = doc.createElement('p');
      as.className = 'wg-assure';
      as.appendChild(doc.createTextNode('✓ ' + ORDER.assure));
      if (isMobile) wrapBtn.appendChild(as); else wrapBtn.parentNode.insertBefore(as, wrapBtn.nextSibling);
    }

    /* 5. 진행 순서 안내 */
    var lead = leadDays();
    var flow = doc.createElement('div');
    flow.className = 'wg-flow';
    flow.innerHTML = '<h4>' + esc(ORDER.flowTitle) + '</h4><ol>' +
      [['주문·결제', '로고 파일은 결제 후에 받아요'], ['시안 확인', '결제 후 시안을 보내드려요'], ['승인 후 제작', '약 ' + lead + '일 (주말·공휴일 제외)'], ['도착', '출고 후 ' + ORDER.shipDays + '일 안팎']]
        .map(function (x, i) { return '<li><i>' + (i + 1) + '</i><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ol>';
    var anchor = doc.querySelector(isMobile ? '.sp_wrap .sp_vbox' : '.vi_info');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(flow, anchor.nextSibling);

    function sync() { for (var i = 0; i < syncers.length; i++) { try { syncers[i](); } catch (e) {} } }
    var timer = null;
    function later() { clearTimeout(timer); timer = setTimeout(sync, 40); setTimeout(sync, 400); }
    ['keyup', 'change', 'click'].forEach(function (ev) { scope.addEventListener(ev, later); });
    sync(); setTimeout(sync, 600); setTimeout(sync, 2000);
  }

  /* 주문서 페이지: 상품페이지에서 고른 희망 수령일을 요청사항 칸에 미리 적어 둡니다 */
  function initOrderMemo() {
    if (!/\/orderform\.php$/.test(path)) return;
    var last = null;
    try { last = JSON.parse(localStorage.getItem('wg_need_last') || 'null'); } catch (e) {}
    if (!last || !last.date || Date.now() - (last.t || 0) > 6 * 3600 * 1000) return;
    var ta = doc.querySelector('textarea[name*="memo"],textarea[name*="msg"],textarea[name*="request"]');
    if (!ta || ta.value) return;
    ta.value = '희망 수령일: ' + last.date + (last.name ? ' (' + last.name + ')' : '');
  }

  /* ------------------------------------------------- 운영진용 설정 불러오기
   * THEME.configUrl 에 적은 주소(관리자에서 고칠 수 있는 글)에서
   *   [위고설정]
   *   제작일 = 5
   *   ...
   *   [/위고설정]
   * 사이의 "이름 = 값" 줄을 읽어 기본값을 덮어씁니다. 읽은 값은 브라우저에
   * 저장해 두고 다음 페이지부터 적용하며, 5분마다 새로 확인합니다. */
  function onOff(v, d) { return /^(끄기|off|false|0|아니오)$/i.test(v) ? false : /^(켜기|on|true|1|예)$/i.test(v) ? true : d; }
  function applyConfig(c) {
    if (!c) return;
    if (c['제작일']) ORDER.prodDays = numOf(c['제작일']) || ORDER.prodDays;
    if (c['시안일']) ORDER.proofDays = numOf(c['시안일']) || ORDER.proofDays;
    if (c['배송일']) ORDER.shipDays = numOf(c['배송일']) || ORDER.shipDays;
    if (c['휴무일']) ORDER.holidays = c['휴무일'].split(/[,\s]+/).filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x); });
    if (c['주문안내']) ORDER.assure = c['주문안내'];
    if (c['대표번호']) CALL.main = c['대표번호'];
    if (c['다이렉트콜']) CALL.direct = c['다이렉트콜'];
    if (c['유의사항제목']) NOTICE.title = esc(c['유의사항제목']);
    var lines = [];
    if (c['유의사항1']) lines.push(esc(c['유의사항1']));
    if (c['유의사항2']) lines.push(esc(c['유의사항2']));
    if (c['유의사항3']) lines.push(esc(c['유의사항3']));
    if (lines.length) NOTICE.lines = lines;
    if (c['유의사항연락']) NOTICE.note = esc(c['유의사항연락']);
    if (c['인스타그램'] && /^https?:\/\//.test(c['인스타그램'])) SNS[0].url = c['인스타그램'];
    if (c['블로그'] && /^https?:\/\//.test(c['블로그'])) SNS[1].url = c['블로그'];
    if (c['채팅']) THEME.chat = onOff(c['채팅'], THEME.chat);
    if (c['주문박스']) THEME.promoOrder = onOff(c['주문박스'], THEME.promoOrder);
  }
  function parseConfig(html) {
    var m = /\[위고설정\]([\s\S]*?)\[\/위고설정\]/.exec(html);
    if (!m) return null;
    var seg = m[1].replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|<\/tr>/gi, '\n').replace(/<[^>]+>/g, '');
    var ta = doc.createElement('textarea'); ta.innerHTML = seg; seg = ta.value;
    var out = {}, any = false;
    seg.split(/\n/).forEach(function (line) {
      var i = line.indexOf('=');
      if (i < 1) return;
      var k = line.slice(0, i).replace(/[\s\u00a0]/g, ''), v = line.slice(i + 1).replace(/\u00a0/g, ' ').replace(/^\s+|\s+$/g, '');
      if (k && v) { out[k] = v; any = true; }
    });
    return any ? out : null;
  }
  function loadConfig() {
    if (!THEME.configUrl) return;
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('wg_cfg') || 'null'); } catch (e) {}
    if (saved && saved.url === THEME.configUrl) { try { applyConfig(saved.data); } catch (e) {} }
    if (saved && saved.url === THEME.configUrl && Date.now() - (saved.t || 0) < 5 * 60 * 1000) return;
    if (!window.fetch) return;
    fetch(THEME.configUrl, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      var data = html ? parseConfig(html) : null;
      try { localStorage.setItem('wg_cfg', JSON.stringify({ url: THEME.configUrl, t: Date.now(), data: data })); } catch (e) {}
    })['catch'](function () {});
  }

  function enhance() {
    if (!doc.body) return;
    if (!isMobile) { try { initSvcTiles(); } catch (e) {} try { initCall(); } catch (e) {} }
    try { initSns(); } catch (e) {}
    try { initChat(); } catch (e) {}
    if (page === 'view' && THEME.promoOrder !== false) { try { initOrderBox(); } catch (e) {} }
    try { initOrderMemo(); } catch (e) {}
    if (THEME.dynamic === false) return;
    try { initProgress(); } catch (e) {}
    try { initReveal(); } catch (e) {}
    if (page === 'view') {
      if (!isMobile) { try { initZoom(); } catch (e) {} }
      try { initBuyBar(); } catch (e) {}
    }
  }
  /* 사이트 자체 슬라이더(slick) 초기화가 끝난 뒤에 실행 */
  function whenReady(fn) {
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { setTimeout(fn, 60); });
    else setTimeout(fn, 60);
  }
  try { loadConfig(); } catch (e) {}
  whenReady(enhance);
  if (!isMobile) initCallEarly();

  /* ------------------------------------------------------------- 스타일 주입 */
  function inject() {
    if (doc.getElementById('wego-ui-style')) return;
    var head = doc.head || doc.getElementsByTagName('head')[0] || root;
    if (THEME.webfont) {
      var link = doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
      head.appendChild(link);
    }
    var style = doc.createElement('style');
    style.id = 'wego-ui-style';
    style.appendChild(doc.createTextNode(common.concat(isMobile ? mo : pc).join('\n')));
    head.appendChild(style);
  }
  inject();

  /* 테마 CSS 가 뒤늦게 로드돼도 우선순위를 잃지 않도록 head 맨 끝으로 재배치 */
  function keepLast() {
    var s = doc.getElementById('wego-ui-style');
    if (s && s.parentNode && s.parentNode.lastChild !== s) s.parentNode.appendChild(s);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', keepLast);
  else keepLast();
  window.addEventListener('load', keepLast);
})();
