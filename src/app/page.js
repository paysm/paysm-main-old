"use client";
import styles from "./page.module.scss";
import Link from "next/link";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>쉽고 빠른 PG 연동 페이즘</title>
        <meta
          name="description"
          content="페이즘과 함께 다양한 결제 수단을 손쉽게 연동하세요. 편리하고 안전한 전자 결제를 지원해 드립니다."
        />
        <meta
          name="keywords"
          content="PG 연동, 전자 결제, 온라인 결제, 간편 결제, 페이즘, 결제 서비스"
        />
        <meta property="og:title" content="쉽고 빠른 PG 연동 | 페이즘" />
        <meta
          property="og:description"
          content="다양한 결제 수단으로 안전하고 편리한 결제를 지원합니다. 지금 전자 결제를 신청하세요!"
        />
        <meta
          property="og:image"
          content="https://paysmnet.vercel.app/images/og.png"
        />
        <meta property="og:url" content="https://www.paysm.com" />
      </Head>
      <main className={styles.container}>
        <section className={styles.container__background}>
          <div className={styles.container__layout}>
            <div className={styles.container__header}>
              <h1>
                쉽고 빠른 PG 연동 <br />
                페이즘
              </h1>
              <p>다양한 결제 수단으로 편리하고 안전한 결제를 지원해 드려요.</p>
              <div className={styles.container__btn}>
                <Link prefetch href="/apply" className="btn primary">
                  전자 결제 신청하기
                </Link>

                <button
                  onClick={() =>
                    (location.href = "mailto:amazon.juicy@gmail.com")
                  }
                  className="btn secondary"
                  aria-label="Inquire"
                >
                  문의하기
                </button>
              </div>
            </div>
            <div>
              <img
                className={`${styles.img} ${styles.mockup}`}
                src="images/mockup.png"
                alt="paysm"
              />
            </div>
          </div>
        </section>
        <section className={styles.container__background}>
          <div className={styles.container__layout}>
            <div className={styles.container__info}>
              <h2>
                페이즘에서 <br /> 최적화된 결제 경험을 만들어 보세요
              </h2>
              <div className={styles.container__info__list}>
                <div className={styles.container__info__list__layout}>
                  <img
                    className={styles.logo}
                    src="images/info1.png"
                    alt="open web service"
                  />
                  <div>
                    <h3>오픈웹 서비스</h3>
                    <p>
                      장소에 상관없이 온라인 결제를 이용하실 수 있도록 오픈 웹
                      서비스를 제공해요.
                    </p>
                  </div>
                </div>
                <div className={styles.container__info__list__layout}>
                  <img src="images/info2.png" alt="mobile service" />
                  <div>
                    <h3>모바일 서비스</h3>
                    <p>
                      어디서나 안정적이고 편리하게 상품을 구매하고 결제하실 수
                      있도록 모바일 환경을 제공해요.
                    </p>
                  </div>
                </div>
                <div className={styles.container__info__list__layout}>
                  <img src="images/info3.png" alt="pay by NFC or QR" />
                  <div>
                    <h3>NFC/QR 결제</h3>
                    <p>
                      가맹점에서 NFC나 QR로 주문하고 원하는 결제 방식을 선택할
                      수 있도록 지원해요.
                    </p>
                  </div>
                </div>
                <div className={styles.container__info__list__layout}>
                  <img
                    src="images/info4.png"
                    alt="sub-seller settlement payments"
                  />
                  <div>
                    <h3>지급대행서비스</h3>
                    <p>
                      하위 판매자의 정산 지급을 대신해 드리는 서비스를 제공해요.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.container__background}>
          <div className={styles.container__layout}>
            <div className={styles.container__price}>
              <h1>
                가입비&nbsp;
                <br />
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "var(--gray5)",
                  }}
                >
                  220,000원
                </span>
                &nbsp;무료
              </h1>
              <h3>
                연관리비&nbsp;
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "var(--gray5)",
                  }}
                >
                  110,000원
                </span>
                &nbsp; 무료
              </h3>
              <p>
                가입비와 연관리비는 가맹점의 계약형태에 따라 상이할 수 있습니다.
              </p>
              <div className={styles.container__btn}>
                <Link prefetch href="/apply" className="btn primary">
                  전자 결제 신청하기
                </Link>
              </div>
            </div>
            <img className={styles.img} src="/images/price.png" alt="price" />
          </div>
        </section>
      </main>
    </>
  );
}
