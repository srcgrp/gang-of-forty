import { Link } from "@tanstack/react-router";
import { CAROUSELS } from "../catalog/carousels";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <section className="footer-section about">
          <h3>درباره هرمان شاپ</h3>
          <p>هرمان شاپ، فروشگاه محصولات خوراکی و نیازهای روزمره.</p>
          <address>آدرس: تهران، خیابان ولیعصر، بالاتر از پارک وی، پلاک ۱۲</address>
          <p id="contact">تلفن: <span dir="ltr">۰۲۱ - ۸۸۷۷۶۶۵۵</span></p>
        </section>
        <section className="footer-section links">
          <h3>لینک دسته‌ها</h3>
          <ul>{CAROUSELS.slice(2).map((category) => <li key={category.id}>
            <Link to="/plp/$carouselId" params={{ carouselId: category.id }} search={{ sort: "default" }}>{category.title}</Link>
          </li>)}</ul>
        </section>
        <section className="footer-section hours">
          <h3>ساعت کاری</h3>
          <p>شنبه تا چهارشنبه: ۹:۰۰ الی ۲۱:۰۰</p>
          <p>پنجشنبه و جمعه: ۱۰:۰۰ الی ۱۸:۰۰</p>
        </section>
      </div>
      <div className="footer-bottom">
        <p>© 2026 تمامی حقوق برای هرمان شاپ محفوظ است.</p>
        <a href="#" className="back-to-top">بازگشت به بالا ⬆</a>
      </div>
    </footer>
  );
}
