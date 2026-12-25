/* =========================================
   AMIT KUMAR - PORTFOLIO STYLESHEET
   Cleaned and organized version
========================================= */

/* 1. Global Styles */
:root {
    --bg-color: #0b0f19;
    --second-bg-color: #111827;
    --text-color: #ffffff;
    --main-color: #00d4ff;
    --secondary-color: #7c3aed;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    text-decoration: none;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 90px;
}

body {
    font-family: 'Poppins', sans-serif;
    background: var(--bg-color);
    color: var(--text-color);
}

img {
    max-width: 100%;
}

::selection {
    background: #38bdf8;
    color: #0f172a;
}

/* 2. Header and Navigation */
.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(11, 15, 25, 0.95);
    z-index: 1000;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo {
    font-size: 28px;
    font-weight: 700;
    color: var(--text-color);
}

.logo span {
    color: var(--main-color);
}

.navbar {
    display: flex;
    gap: 30px;
}

.navbar a {
    color: #cbd5e1;
    font-size: 14px;
    transition: 0.3s;
}

.navbar a:hover,
.navbar a.active {
    color: var(--main-color);
}

.menu-btn {
    display: none;
    background: none;
    border: none;
    color: white;
    font-size: 28px;
    cursor: pointer;
}

/* 3. Home Section */
.home {
    min-height: 100vh;
    padding: 130px 8% 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
}

.home-content {
    max-width: 650px;
}

.intro {
    color: var(--main-color);
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 4px;
    margin-bottom: 15px;
}

.home-content h1 {
    font-size: clamp(42px, 6vw, 70px);
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 10px;
}

.home-content h2 {
    font-size: clamp(24px, 3vw, 35px);
    color: var(--main-color);
    margin-bottom: 20px;
}

.home-description {
    color: #aab4c5;
    font-size: 15px;
    line-height: 1.9;
    max-width: 580px;
}

.home-buttons {
    display: flex;
    gap: 15px;
    margin-top: 30px;
    flex-wrap: wrap;
}

/* 4. Buttons */
.btn {
    display: inline-block;
    padding: 12px 25px;
    background: var(--main-color);
    color: #07111b;
    border-radius: 6px;
    font-weight: 600;
    transition: 0.3s ease;
}

.btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 25px rgba(0, 212, 255, 0.3);
}

.btn-outline {
    background: transparent;
    border: 1px solid var(--main-color);
    color: var(--main-color);
}

/* 5. Social Links */
.social-links {
    display: flex;
    gap: 25px;
    margin-top: 35px;
}

.social-links a {
    color: #cbd5e1;
    font-size: 15px;
    transition: 0.3s;
}

.social-links a:hover {
    color: var(--main-color);
}

/* 6. Profile Image */
.home-image {
    display: flex;
    justify-content: center;
    align-items: center;
}

.image-box {
    width: 330px;
    height: 330px;
    border-radius: 50%;
    padding: 8px;
    background: linear-gradient(135deg, var(--main-color), var(--secondary-color));
    box-shadow: 0 0 40px rgba(0, 212, 255, 0.2);
}

.image-box img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: var(--second-bg-color);
}

/* 7. Common Section Styles */
.section {
    scroll-margin-top: 80px;
}

.section-title {
    text-align: center;
    margin-bottom: 50px;
}

.section-title h2 {
    font-size: 36px;
    font-weight: 700;
    color: #ffffff;
    position: relative;
    display: inline-block;
    margin-bottom: 10px;
}

.section-title h2::after {
    content: "";
    display: block;
    width: 60px;
    height: 3px;
    background: #38bdf8;
    margin: 12px auto 0;
    border-radius: 5px;
}

.section-title p {
    color: #94a3b8;
    font-size: 16px;
}

/* 8. About Section */
.about {
    padding: 100px 8%;
    background: var(--second-bg-color);
}

.section-heading {
    text-align: center;
    margin-bottom: 55px;
}

.section-heading p {
    color: var(--main-color);
    font-size: 14px;
    letter-spacing: 3px;
    font-weight: 600;
}

.section-heading h2 {
    font-size: 40px;
    margin-top: 10px;
}

.section-heading h2 span {
    color: var(--main-color);
}

.about-container {
    max-width: 950px;
    margin: auto;
}

.about-content h3 {
    font-size: 30px;
    margin-bottom: 8px;
}

.about-content h4 {
    color: var(--main-color);
    font-size: 19px;
    margin-bottom: 20px;
}

.about-content p {
    color: #aab4c5;
    line-height: 1.9;
    font-size: 15px;
    margin-bottom: 15px;
}

.about-details {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin: 30px 0;
}

.about-details div {
    padding: 15px;
    background: var(--bg-color);
    border-radius: 6px;
    border-left: 3px solid var(--main-color);
}

.about-details strong {
    color: var(--main-color);
    display: block;
    margin-bottom: 5px;
}

.about-details span {
    color: #cbd5e1;
    font-size: 14px;
}

/* 9. Skills Section */
.skills {
    padding: 100px 8%;
    background: #0f172a;
}

.skills-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.skill-card {
    background: #1e293b;
    padding: 30px 20px;
    border: 1px solid #334155;
    border-radius: 12px;
    text-align: center;
    transition: 0.3s ease;
}

.skill-card:hover {
    transform: translateY(-8px);
    border-color: #38bdf8;
}

.skill-icon {
    font-size: 40px;
    margin-bottom: 15px;
}

.skill-card h3 {
    color: #ffffff;
    font-size: 21px;
    margin-bottom: 10px;
}

.skill-card p {
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.6;
}

/* 10. Education Section */
.education {
    padding: 100px 8%;
    background: #0b1120;
}

.education-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    max-width: 1100px;
    margin: auto;
}

.education-card {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    background: #1e293b;
    padding: 30px;
    border: 1px solid #334155;
    border-radius: 12px;
    transition: 0.3s ease;
}

.education-card:hover {
    transform: translateY(-6px);
    border-color: #38bdf8;
    box-shadow: 0 10px 25px rgba(56, 189, 248, 0.08);
}

.education-icon {
    font-size: 38px;
    min-width: 45px;
}

.education-year {
    display: inline-block;
    color: #38bdf8;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 12px;
}

.education-content h3 {
    color: #ffffff;
    font-size: 20px;
    line-height: 1.5;
    margin-bottom: 10px;
}

.education-content h4 {
    color: #38bdf8;
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 12px;
}

.education-grade {
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.6;
}

/* 11. Projects Section */
.projects {
    padding: 100px 8%;
    background: #0f172a;
}

.projects-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
    max-width: 1100px;
    margin: auto;
}

.project-card {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 14px;
    overflow: hidden;
    transition: 0.3s ease;
}

.project-card:hover {
    transform: translateY(-7px);
    border-color: #38bdf8;
}

.project-image {
    width: 100%;
    height: 220px;
    background: #263449;
    overflow: hidden;
}

.project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: 0.4s ease;
}

.project-card:hover .project-image img {
    transform: scale(1.05);
}

.project-content {
    padding: 25px;
}

.project-category {
    color: #38bdf8;
    font-size: 13px;
    font-weight: 600;
}

.project-content h3 {
    color: #ffffff;
    font-size: 25px;
    margin: 12px 0;
}

.project-content p {
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.7;
    margin-bottom: 20px;
}

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-bottom: 22px;
}

.project-tech span {
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.2);
    padding: 6px 11px;
    border-radius: 5px;
    font-size: 12px;
}

.project-links a {
    display: inline-block;
    color: #38bdf8;
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s ease;
}

.project-links a:hover {
    color: #ffffff;
}

/* 12. Contact Section */
.contact {
    padding: 100px 8%;
    background: #0b1120;
}

.contact-container {
    max-width: 850px;
    margin: auto;
}

.contact-info {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.contact-card {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 22px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 10px;
    transition: 0.3s ease;
}

.contact-card:hover {
    transform: translateY(-5px);
    border-color: #38bdf8;
}

.contact-icon {
    font-size: 30px;
}

.contact-card h3 {
    color: #ffffff;
    font-size: 17px;
    margin-bottom: 7px;
}

.contact-card a,
.contact-card p {
    color: #94a3b8;
    font-size: 14px;
    text-decoration: none;
    overflow-wrap: anywhere;
}

.contact-card a:hover {
    color: #38bdf8;
}

/* 13. Footer Section */
.footer {
    background: #020617;
    padding: 60px 8% 20px;
    border-top: 1px solid #1e293b;
}

.footer-container {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 50px;
    max-width: 1100px;
    margin: auto;
    padding-bottom: 40px;
}

.footer-logo {
    display: inline-block;
    color: #ffffff;
    font-size: 28px;
    font-weight: 700;
    text-decoration: none;
    margin-bottom: 15px;
}

.footer-logo span {
    color: #38bdf8;
}

.footer-about p {
    color: #94a3b8;
    font-size: 14px;
    line-height: 1.8;
    max-width: 350px;
}

.footer-links,
.footer-social {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.footer-links h3,
.footer-social h3 {
    color: #ffffff;
    font-size: 18px;
    margin-bottom: 10px;
}

.footer-links a,
.footer-social a {
    color: #94a3b8;
    font-size: 14px;
    text-decoration: none;
    transition: 0.3s ease;
}

.footer-links a:hover,
.footer-social a:hover {
    color: #38bdf8;
    padding-left: 5px;
}

.footer-bottom {
    border-top: 1px solid #1e293b;
    padding-top: 20px;
    text-align: center;
}

.footer-bottom p {
    color: #94a3b8;
    font-size: 13px;
}

/* 14. Responsive Design - Tablet */
@media (max-width: 900px) {
    .header {
        padding: 18px 5%;
    }

    .home {
        padding-left: 5%;
        padding-right: 5%;
        gap: 30px;
    }

    .image-box {
        width: 260px;
        height: 260px;
    }

    .navbar {
        gap: 15px;
    }

    .skills-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .education-container,
    .projects-container {
        grid-template-columns: 1fr;
    }
}

/* 15. Responsive Design - Mobile */
@media (max-width: 650px) {
    .header {
        padding: 15px 5%;
    }

    .menu-btn {
        display: block;
    }

    .navbar {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: var(--second-bg-color);
        display: none;
        flex-direction: column;
        padding: 20px 5%;
        gap: 20px;
    }

    .navbar.active {
        display: flex;
    }

    .home {
        flex-direction: column-reverse;
        text-align: center;
        padding-top: 120px;
    }

    .home-content {
        width: 100%;
    }

    .home-description {
        margin: auto;
    }

    .home-buttons,
    .social-links {
        justify-content: center;
    }

    .image-box {
        width: 220px;
        height: 220px;
    }

    .about {
        padding: 75px 5%;
    }

    .section-heading h2 {
        font-size: 32px;
    }

    .about-content h3 {
        font-size: 25px;
    }

    .about-details {
        grid-template-columns: 1fr;
    }

    .skills,
    .education,
    .projects,
    .contact {
        padding: 70px 6%;
    }

    .skills-container,
    .contact-info {
        grid-template-columns: 1fr;
    }

    .section-title h2 {
        font-size: 29px;
    }

    .section-title p {
        font-size: 14px;
    }

    .education-card {
        padding: 22px;
        gap: 15px;
    }

    .education-icon {
        font-size: 30px;
        min-width: 35px;
    }

    .education-content h3 {
        font-size: 18px;
    }

    .education-content h4 {
        font-size: 14px;
    }

    .project-content {
        padding: 20px;
    }

    .project-image {
        height: 190px;
    }

    .contact-card {
        padding: 18px;
    }

    .footer {
        padding: 45px 6% 20px;
    }

    .footer-container {
        grid-template-columns: 1fr;
        gap: 30px;
    }
}


.project-card:last-child .project-image img {
    object-position: center top;
}