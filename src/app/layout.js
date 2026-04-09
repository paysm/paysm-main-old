"use client";
import Link from "next/link";
import "./globals.css";
import styles from "./layout.module.scss";
import { X, AlignJustify } from "lucide-react";
import { useState } from "react";
import Head from "next/head";

export default function RootLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const handleLinkClick = (href) => {
    setIsOpen(false);
  };
  return (
    <html lang="en">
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
      <body>
        <div className={styles.container}>
          <header className={styles.container__header}>
            <nav className={styles.container__header__navigation}>
              <Link href="/" aria-label="Paysm Homepage">
                <img
                  className={`${styles.img} ${styles.logo}`}
                  src="images/logo.png"
                  alt="paysm"
                  loading="lazy"
                />
              </Link>

              <ul className={styles.menu}>
                <li className={styles.menu__list}>
                  <Link href="/apply">전자 결제 신청</Link>
                </li>
                <li className={styles.menu__list}>
                  <Link href="/request">업무 제휴 문의</Link>
                </li>
                <li className={styles.menu__list}>
                  <Link href="/customer">고객센터</Link>
                </li>
                <li className={styles.menu__list}>
                  <Link href="/developer">개발자 센터</Link>
                </li>
                <li className={styles.menu__list}>
                  <button
                    onClick={() =>
                      (location.href = "mailto:amazon.juicy@gmail.com")
                    }
                    className="btn primary"
                    aria-label="Inquire"
                  >
                    문의하기
                  </button>
                </li>

                <li className={styles.menu__icon}>
                  <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <AlignJustify />}
                  </button>
                </li>
              </ul>
            </nav>
          </header>

          {isOpen && (
            <div className={styles.mobile}>
              <ul className={styles.mobile__menu}>
                <li
                  className={`${styles.mobile__menu__list} ${styles.mobile__menu__list__icon}`}
                >
                  <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <AlignJustify />}
                  </button>
                </li>
                <li>
                  <Link
                    className={styles.mobile__menu__list}
                    href="/apply"
                    onClick={() => handleLinkClick("/apply")}
                  >
                    전자 결제 신청
                  </Link>
                </li>
                <li>
                  <Link
                    className={styles.mobile__menu__list}
                    href="/request"
                    onClick={() => handleLinkClick("/request")}
                  >
                    업무 제휴 문의
                  </Link>
                </li>
                <li>
                  <Link
                    className={styles.mobile__menu__list}
                    href="/customer"
                    onClick={() => handleLinkClick("/customer")}
                  >
                    고객센터
                  </Link>
                </li>
                <li>
                  <Link
                    className={styles.mobile__menu__list}
                    href="/developer"
                    onClick={() => handleLinkClick("/developer")}
                  >
                    개발자 센터
                  </Link>
                </li>
                <li className={styles.mobile__menu__list}>
                  <button
                    onClick={() =>
                      (location.href = "mailto:amazon.juicy@gmail.com")
                    }
                    className="btn primary"
                    aria-label="Inquire"
                  >
                    문의하기
                  </button>
                </li>
              </ul>
            </div>
          )}

          {children}
          <footer className={styles.layout}>
            <div className={styles.footer}>
              <div>
                <img
                  className={styles.logo}
                  src="images/logo.png"
                  alt="paysm"
                />
              </div>
              <ul className={styles.footer__info}>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>주식회사 페이즘</strong>&nbsp; 대구광역시 북구
                    옥산로 111, 5층 A04
                  </p>
                </li>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>대표</strong>&nbsp; 이주현
                  </p>
                </li>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>사업자등록번호</strong>&nbsp; 798-88-02520
                  </p>
                </li>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>전자지급결제대행업 등록번호</strong>&nbsp;
                    02-004-00209
                  </p>
                </li>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>PHONE</strong>&nbsp; 053-267-0880 / 010-6871-0770
                  </p>
                </li>
                <li className={styles.footer__info__list}>
                  <p>
                    <strong>EMAIL</strong>&nbsp; help@skyclassism.com
                  </p>
                </li>
                {/* <li className={styles.footer__info__list}>
                  <p>
                    <strong>Family Site</strong>&nbsp;
                    <Link href="https://skyclassism.com/">스카이클래스</Link>
                  </p>
                </li> */}
              </ul>
              <div className={styles.footer__policy}>
                <p>
                  <small>
                    주식회사 스카이클래스 &copy; 2022. All Rights Reserved{" "}
                  </small>
                </p>
                <ul className={styles.footer__policy__list}>
                  <li className={styles.footer__policy__item}>
                    <Link href="https://even-smile-8b5.notion.site/38dce64455b84384823ac6cd019c7246">
                      개인정보처리방침
                    </Link>
                  </li>
                  <li className={styles.footer__policy__item}>
                    <Link href="https://even-smile-8b5.notion.site/492c811fed374e56b21bbc45931d41a8">
                      위치기반서비스 이용약관
                    </Link>
                  </li>
                  <li className={styles.footer__policy__item}>
                    <Link href="https://even-smile-8b5.notion.site/a045b9c213514980a9e1b558fa3cd00a">
                      전자금융거래 이용약관
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
