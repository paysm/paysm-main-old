import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const formData = await req.json();
    console.log("Received Data:", formData); // 콘솔로 데이터 확인

    const { name, email, message, selectedTab, company } = formData;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: email,
      to: "casmopiler@gmail.com",
      subject: `새로운 전자 결제 신청이 접수되었습니다 : ${company}님 (${selectedTab})`,
      text: `새로운 전자 결제 신청이 도착했습니다.\n\n보낸 사람: ${name} (${email})\n\n메시지 내용: ${message}`,
      html: `
    <h2>새로운 전자 결제 신청이 도착했습니다.</h2>
    <ul>
      <li><strong>사업자:</strong> ${selectedTab}</li>
      <li><strong>회사명:</strong> ${company}</li>
      <li><strong>사업자등록번호:</strong> ${formData.businessNumber}</li>
      <li><strong>대표자명:</strong> ${formData.name}</li>
      <li><strong>대표자 생년월일:</strong> ${formData.birthDate}</li>
      <li><strong>사업자 계좌번호:</strong> ${formData.accountNumber}</li>
      <li><strong>예금주명:</strong> ${formData.accountName}</li>
      <li><strong>사업장 주소:</strong> ${formData.address}</li>
      <li><strong>사업장 대표 전화번호:</strong> ${formData.tel}</li>
      <li><strong>사업장 대표 이메일:</strong> ${formData.email}</li>
      <li><strong>회사 홈페이지:</strong> ${formData.homepage}</li>
      <li><strong>자사몰 주소:</strong> ${formData.mall}</li>
      <li><strong>요청사항:</strong> ${formData.message}</li>
    </ul>
  `,
    };
    await transporter.sendMail(mailOptions);

    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    console.error("Error sending email:", error.message);

    return new Response(JSON.stringify({ message: "Error sending email" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
