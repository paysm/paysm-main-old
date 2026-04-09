import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const requestData = await req.json();
    console.log("Received Data:", requestData); // 콘솔로 데이터 확인

    const { company, email, message } = requestData;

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
      subject: `새로운 문의가 접수되었습니다 : ${company}`,
      text: `새로운 문의가 접수되었습니다.\n\n회사명: ${company}\n이메일: ${email}\n\n문의 내용:\n${message}`,
      html: `
        <h2>${company}에서 새로운 문의가 접수되었습니다.</h2>
        <ul>
          <li><strong>회사명:</strong> ${requestData.company}</li>
          <li><strong>사업자등록번호:</strong> ${requestData.businessNumber}</li>
          <li><strong>연락처:</strong> ${requestData.tel}</li>
          <li><strong>이메일:</strong> ${requestData.email}</li>
          <li><strong>제목:</strong> ${requestData.title}</li>
          <li><strong>문의 내용:</strong> ${requestData.message}</li>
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
