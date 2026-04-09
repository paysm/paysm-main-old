"use client";
import styles from "./page.module.scss";
import { useState } from "react";
import Head from "next/head";
import { Toaster, toast } from "sonner";

export default function Apply() {
  const [selectedTab, setSelectedTab] = useState("개인 사업자");
  const tabs = ["개인 사업자", "법인 사업자", "비영리 법인"];

  const [formData, setFormData] = useState({
    company: "",
    businessNumber: "",
    name: "",
    birthDate: "",
    accountNumber: "",
    accountName: "",
    address: "",
    tel: "",
    email: "",
    homepage: "",
    mall: "",
    message: "",
    selectedTab: "개인 사업자",
  });

  const handleTabChange = (tab) => {
    setSelectedTab(tab);
    setFormData({ ...formData, selectedTab: tab });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "tel" || name === "businessNumber") {
      formattedValue = value.replace(/\D/g, "");
    }

    if (name === "tel") {
      if (formattedValue.length <= 3) {
      } else if (formattedValue.length <= 7) {
        formattedValue = `${formattedValue.slice(0, 3)}-${formattedValue.slice(
          3
        )}`;
      } else {
        formattedValue = `${formattedValue.slice(0, 3)}-${formattedValue.slice(
          3,
          7
        )}-${formattedValue.slice(7, 11)}`;
      }
    } else if (name === "businessNumber") {
      if (formattedValue.length <= 3) {
      } else if (formattedValue.length <= 5) {
        formattedValue = `${formattedValue.slice(0, 3)}-${formattedValue.slice(
          3
        )}`;
      } else {
        formattedValue = `${formattedValue.slice(0, 3)}-${formattedValue.slice(
          3,
          5
        )}-${formattedValue.slice(5, 10)}`;
      }
    }
    setFormData({ ...formData, [name]: formattedValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await toast.promise(
      fetch("/api/send-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }).then(async (response) => {
        if (!response.ok) throw new Error("메일 전송 실패");
        return response.json();
      }),
      {
        loading: "메일 전송 중...",
        success: "메일이 성공적으로 전송되었습니다!",
        error: (err) => `메일 전송 실패: ${err.message}`,
      },
      { duration: 5000 } // 자동으로 닫힘
    );

    setFormData({
      company: "",
      businessNumber: "",
      name: "",
      birthDate: "",
      accountNumber: "",
      accountName: "",
      address: "",
      tel: "",
      email: "",
      homepage: "",
      mall: "",
      message: "",
      selectedTab: "개인 사업자",
    });
  };

  return (
    <>
      <Head>
        <title>전자 계좌 신청</title>
        <meta
          name="description"
          content="전자 계좌 신청 페이지에서 간편하게 전자 결제 계좌를 신청하고 다양한 결제 서비스를 이용하세요."
        />
        <meta
          name="keywords"
          content="전자 계좌, 신청, 결제 서비스, 전자 결제, 온라인 계좌, 간편 결제"
        />
        <meta property="og:title" content="전자 계좌 신청 | 페이즘" />
        <meta
          property="og:description"
          content="페이즘을 통해 간편하게 전자 계좌를 신청하고 안전한 결제 서비스를 이용해 보세요."
        />
        <meta
          property="og:image"
          content="https://paysmnet.vercel.app/images/og.png"
        />
        <meta property="og:url" content="https://www.paysm.com/apply" />
      </Head>

      <main className={styles.container}>
        <div className={styles.container__layout}>
          <section className={styles.container__header}>
            <img src="/images/apply.png" alt="apply" />
            <h1>전자 결제 신청</h1>
            <p>
              전자 결제 서비스를 신청하여 안전하고 빠른 결제 경험을 시작해
              보세요.
            </p>
          </section>
          <section className={styles.container__content}>
            <h2 className="sr-only">전자 계좌 신청 양식</h2>

            <form
              className={styles.container__content__form}
              onSubmit={handleSubmit}
              encType="text/plain"
            >
              <div className={styles.container__content__form__tabs}>
                {tabs.map((tab) => (
                  <button
                    data-tab="tab"
                    key={tab}
                    type="button"
                    className={`${styles.tab} ${
                      selectedTab === tab ? styles.active : ""
                    }`}
                    onClick={() => handleTabChange(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className={styles.container__content__form__input}>
                <label htmlFor="company">*회사명</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="스카이클래스"
                  required
                />

                <label htmlFor="businessNumber">사업자등록번호</label>
                <input
                  type="text"
                  id="businessNumber"
                  name="businessNumber"
                  value={formData.businessNumber}
                  onChange={handleChange}
                  pattern="^\d{3}-\d{2}-\d{5}$"
                  placeholder="123-45-67890"
                  // required
                />
                <label htmlFor="name">대표자명</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="홍길동"
                  // required
                />

                <label htmlFor="birthDate">대표자 생년월일</label>
                <input
                  type="date"
                  id="birthDate"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  // required
                />
                <label htmlFor="accountNumber">사업자 계좌번호</label>
                <input
                  type="text"
                  id="accountNumber"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  pattern="^\d{10}$"
                  maxLength={10}
                  placeholder="1234567890"
                  // required
                />
                <label htmlFor="accountName">예금주명</label>
                <input
                  type="text"
                  id="accountName"
                  name="accountName"
                  value={formData.accountName}
                  onChange={handleChange}
                  placeholder="홍길동"
                  // required
                />

                <label htmlFor="address">사업장 주소</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="주소 선택"
                  // required
                />

                <label htmlFor="tel">사업장 대표 전화번호</label>
                <input
                  type="tel"
                  id="tel"
                  name="tel"
                  value={formData.tel}
                  onChange={handleChange}
                  pattern="^0\d{1,2}-\d{3,4}-\d{4}$"
                  placeholder="010-1234-5678"
                  // required
                />

                <label htmlFor="email">사업장 대표 이메일</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@domain.com"
                  // required
                />

                <label htmlFor="homepage">회사 홈페이지</label>
                <input
                  type="url"
                  id="homepage"
                  name="homepage"
                  value={formData.homepage}
                  onChange={handleChange}
                  placeholder="https://www.example.com"
                  // required
                />

                <label htmlFor="mall">자사몰 주소</label>
                <input
                  type="url"
                  id="mall"
                  name="mall"
                  value={formData.mall}
                  onChange={handleChange}
                  placeholder="https://www.example.com"
                />

                <label htmlFor="message">요청사항</label>
                <textarea
                  type="text"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="추가로 요청사항이 있으실 경우 입력해주세요."
                />
              </div>
              <button className="btn primary" type="submit">
                제출하기
              </button>
            </form>
          </section>
        </div>
      </main>

      <Toaster />
    </>
  );
}
