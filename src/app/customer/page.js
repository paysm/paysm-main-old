"use client";
import styles from "./page.module.scss";
import Head from "next/head";

export default function Customer() {
  return (
    <>
      <Head>
        <title>고객센터</title>
        <meta
          name="description"
          content="페이즘 고객센터에서는 서비스 관련 문의와 지원을 받을 수 있습니다. 다양한 문제 해결을 위해 저희 팀이 도와드립니다."
        />
        <meta
          name="keywords"
          content="고객센터, 문의, 서비스 지원, 고객 지원, 결제 서비스, 페이즘"
        />
        <meta property="og:title" content="고객센터 | 페이즘" />
        <meta
          property="og:description"
          content="페이즘 고객센터에서 결제 서비스와 관련된 모든 문의 사항에 대해 지원을 받으세요. 빠르고 친절한 고객 서비스를 제공합니다."
        />
        <meta property="og:image" content="https://paysmnet.vercel.app/images/og.png" />
        <meta property="og:url" content="https://www.paysm.com/customer" />
      </Head>

      <main className={styles.container}>
        <section className={styles.container__header}>
          <h1>무엇을 도와드릴까요?</h1>
          <p>
            궁금하신 사항이나 도움이 필요하시면 언제든지 고객센터로 문의해
            주세요.
          </p>
        </section>
        <section className={styles.container__content}>
          <a
            href="https://open.kakao.com/o/s1yNMose"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/images/kakao.png" alt="kakaotalk" />
            <h3>카카오톡</h3>
          </a>
          <a
            href="https://talk.naver.com/ct/w4p495?frm=pblog#nafullscreen"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/images/naver.png" alt="naver" />
            <h3>네이버톡톡</h3>
          </a>
          <a href="mailto:help@skyclassism.com">
            <img src="/images/email.png" alt="email" />
            <h3>이메일</h3>
          </a>
        </section>
      </main>
    </>
  );
}
