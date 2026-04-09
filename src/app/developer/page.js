"use client";
import styles from "./page.module.scss";
import Head from "next/head";
import Link from "next/link";

export default function Developer() {
  return (
    <>
      <Head>
        <title>개발자 센터</title>
        <meta
          name="description"
          content="페이즘 개발자 센터에서는 API 문서, 개발 가이드, 최신 기술 자료를 제공합니다. 개발자들이 필요로 하는 리소스를 한 곳에서 확인할 수 있습니다."
        />
        <meta
          name="keywords"
          content="개발자 센터, API 문서, 기술 자료, 개발 가이드, 페이즘, 개발자 리소스"
        />
        <meta property="og:title" content="개발자 센터 | 페이즘" />
        <meta
          property="og:description"
          content="페이즘 개발자 센터에서 API, 기술 자료, 개발 가이드를 통해 보다 효율적인 개발을 지원합니다."
        />
        <meta property="og:image" content="https://paysmnet.vercel.app/images/og.png" />
        <meta property="og:url" content="https://www.paysm.com/developer" />
      </Head>

      <main className={styles.container}>
        <section className={styles.container__background}>
          <div className={styles.container__layout}>
            <div className={styles.container__header}>
              <h1>
                쉽고 직관적인 <br />
                결제 연동
              </h1>
              <p>개발자 센터에서 효율적인 개발 환경을 구축해 보세요.</p>
              <div className={styles.container__btn}>
                <Link prefetch
                  href="https://docs.skyclassism.com/"
                  className="btn primary"
                >
                  바로가기
                </Link>
              </div>
            </div>
            <div>
              <img
                className={styles.img}
                src="images/developer.png"
                alt="developer"
              />
            </div>
          </div>
        </section>

        <section className={styles.container__layout}>
          <div className={styles.container__content}>
            <h2>언어별 코드 예제로 바로 이동해 보세요.</h2>
            <div className={styles.container__content__list}>
              <a
                href="https://bitbucket.org/skyclass/paysm-sample-php/src/main/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/images/php.png" alt="php" />
                <h3>PHP</h3>
              </a>
              <a
                href="https://bitbucket.org/skyclass/paysm-sample-jsp/src/main/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/images/jsp.png" alt="JSP" />
                <h3>JSP</h3>
              </a>
              <a
                href="https://bitbucket.org/skyclass/paysm-sample-springboot/src/main/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/images/spring.png" alt="spring" />
                <h3>Spring</h3>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
