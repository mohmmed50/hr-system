<a href="https://hr-system.404legend.space"><img src=".github/readme/banner.webp" alt="HR System: from the fingerprint to the payslip" width="100%"></a>

An Arabic HR platform for factories and companies. An employee puts a finger on the reader, and lateness, overtime and the final payslip are worked out from there.

**[Take the tour](https://hr-system.404legend.space)** · [Ask for a trial on WhatsApp](https://wa.me/201150386690) · [404legend.space](https://404legend.space)

> This repository holds the product tour, not the HR platform itself. Every name and number in the screens is sample data.

## What it does

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/readme/attendance.webp" alt="Attendance screen with check-in times, lateness and status" width="100%">
      <h3>Attendance</h3>
      Punches arrive straight from the fingerprint device. Lateness and overtime follow each person's own shift.
    </td>
    <td width="50%" valign="top">
      <img src=".github/readme/payslip.webp" alt="Payslip listing salary, allowances, overtime, deductions and net pay" width="100%">
      <h3>Payroll</h3>
      Salary, allowances, overtime and deductions add up on their own, and every line has a reason behind it.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/readme/assistant.webp" alt="Assistant answering who was late the most this month" width="100%">
      <h3>Assistant</h3>
      Managers ask in everyday Egyptian Arabic and get an answer from their own data. It reads, and never changes anything.
    </td>
    <td width="50%" valign="top">
      <img src=".github/readme/approvals.webp" alt="Edit requests waiting for approval, with a log of changes" width="100%">
      <h3>Approvals and history</h3>
      Sensitive edits wait for approval, then stay on record with who made them and when.
    </td>
  </tr>
</table>

It also covers job applications, employee documents, leave, shifts, field assignments, labour cost per department, and Excel and CSV reports. Each role sees only what belongs to it.

## About this tour

One page in plain HTML, CSS and JavaScript, with [GSAP](https://gsap.com) driving the scroll story. There is no build step. Visitors who ask their device for reduced motion get the same content without the animation.

```bash
git clone https://github.com/mohmmed50/hr-system.git
cd hr-system
npx serve .
```

| File | What is in it |
| --- | --- |
| `index.html` | All the content, including the sample screens |
| `style.css` | Layout, colours and the right-to-left design |
| `main.js` | The scroll story |
| `vendor/` | GSAP and ScrollTrigger, stored locally |

Built by [404 Legend](https://404legend.space).
