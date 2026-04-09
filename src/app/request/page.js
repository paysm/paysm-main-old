"use client";
import styles from "./page.module.scss";
import { useState } from "react";
import Head from "next/head";
import { Toaster, toast } from "sonner";

export default function Request() {
  const [requestData, setRequestData] = useState({
    company: "",
    businessNumber: "",
    tel: "",
    email: "",
    title: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "tel" || name === "businessNumber") {
      formattedValue = value.replace(/\D/g, "");

      if (name === "tel") {
        formattedValue =
          formattedValue.length <= 3
            ? formattedValue
            : formattedValue.length <= 7
            ? `${formattedValue.slice(0, 3)}-${formattedValue.slice(3)}`
            : `${formattedValue.slice(0, 3)}-${formattedValue.slice(
                3,
                7
              )}-${formattedValue.slice(7, 11)}`;
      } else if (name === "businessNumber") {
        formattedValue =
          formattedValue.length <= 3
            ? formattedValue
            : formattedValue.length <= 5
            ? `${formattedValue.slice(0, 3)}-${formattedValue.slice(3)}`
            : `${formattedValue.slice(0, 3)}-${formattedValue.slice(
                3,
                5
              )}-${formattedValue.slice(5, 10)}`;
      }
    }

    setRequestData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await toast.promise(
      fetch("/api/send-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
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

    setRequestData({
      company: "",
      businessNumber: "",
      tel: "",
      email: "",
      title: "",
      message: "",
    });
  };

  return (
    <>
      <Head>
        <title>업무 제휴 문의</title>
        <meta name="description" content="업무 제휴 문의 페이지입니다." />
      </Head>

      <main className={styles.container}>
        <div className={styles.container__layout}>
          <section className={styles.container__header}>
            <img src="/images/request.png" alt="message" />
            <h1>업무 제휴 문의</h1>
            <p>업무 제휴에 관심이 있으시면 언제든지 문의해 주세요.</p>
          </section>

          <section className={styles.container__content}>
            <h2 className="sr-only">업무 제휴 문의 양식</h2>

            <form
              className={styles.container__content__form}
              onSubmit={handleSubmit}
            >
              <div className={styles.container__content__form__input}>
                <label htmlFor="company">*상호명</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={requestData.company}
                  onChange={handleChange}
                  placeholder="스카이클래스"
                  required
                />

                <label htmlFor="businessNumber">사업자등록번호</label>
                <input
                  type="text"
                  id="businessNumber"
                  name="businessNumber"
                  value={requestData.businessNumber}
                  onChange={handleChange}
                  pattern="^\d{3}-\d{2}-\d{5}$"
                  placeholder="123-45-67890"
                />

                <label htmlFor="tel">연락처</label>
                <input
                  type="tel"
                  id="tel"
                  name="tel"
                  value={requestData.tel}
                  onChange={handleChange}
                  pattern="^0\d{1,2}-\d{3,4}-\d{4}$"
                  placeholder="010-1234-5678"
                />

                <label htmlFor="email">이메일</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={requestData.email}
                  onChange={handleChange}
                  placeholder="example@domain.com"
                  // required
                />

                <label htmlFor="title">제목</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={requestData.title}
                  onChange={handleChange}
                  placeholder="[스카이클래스] 마케팅 제휴 제안"
                />

                <label htmlFor="message">문의</label>
                <textarea
                  id="message"
                  name="message"
                  value={requestData.message}
                  onChange={handleChange}
                  placeholder="문의사항이 있으실 경우 입력해주세요."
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
