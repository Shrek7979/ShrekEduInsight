import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta charSet="utf-8" />
        {/* Ctrl+S(⌘S) 페이지 저장 막기 */}
        <script dangerouslySetInnerHTML={{ __html: "addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.code==='KeyS')e.preventDefault()},true)" }} />
        {/* 한글 웹 글꼴 Pretendard: 화면에 쓰인 글자만 내려받음 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

