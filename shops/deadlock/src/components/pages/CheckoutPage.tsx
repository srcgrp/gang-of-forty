import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Notyf } from "notyf";
import { useCartStore } from "../../hooks/useCartStore";
import { useCatalog } from "../../hooks/useCatalog";
import { cartTotal } from "../../features/cart/cartState";
import { saveOrder } from "../../storage/orderStorage";

type Field = "name" | "mobile" | "address";
type Values = Record<Field, string>;
const initial: Values = { name: "", mobile: "", address: "" };
const notyf = new Notyf();

function normalizeMobile(value: string): string {
  return value.trim().replace(/[۰-۹٠-٩]/g, (digit) =>
    String((digit.charCodeAt(0) - (digit >= "۰" ? 1776 : 1632))),
  );
}

function errorsFor(values: Values): Values {
  return {
    name: values.name.trim() ? "" : "نام را وارد کنید.",
    mobile: /^09\d{9}$/.test(normalizeMobile(values.mobile)) ? "" : "شماره موبایل ۱۱ رقمی معتبر وارد کنید.",
    address: values.address.trim() ? "" : "نشانی را وارد کنید.",
  };
}

export default function CheckoutPage() {
  const { state, retry } = useCatalog();
  const lines = useCartStore((store) => store.lines);
  const clear = useCartStore((store) => store.clear);
  const navigate = useNavigate();
  const [values, setValues] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState("");
  const name = useRef<HTMLInputElement>(null);
  const mobile = useRef<HTMLInputElement>(null);
  const address = useRef<HTMLTextAreaElement>(null);
  const errors = errorsFor(values);

  function change(field: Field, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setSaveError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (errors.name) { name.current?.focus(); return; }
    if (errors.mobile) { mobile.current?.focus(); return; }
    if (errors.address) { address.current?.focus(); return; }
    if (state.status !== "success" || lines.length === 0) return;
    const validStock = lines.every((line) =>
      state.products.some((product) => product.id === line.productId) &&
      line.quantity <= (state.stock.items[line.productId] ?? 0),
    );
    if (!validStock) { setSaveError("موجودی سبد تغییر کرده است. سبد را بررسی کنید."); return; }
    const buyer = { name: values.name.trim(), mobile: normalizeMobile(values.mobile), address: values.address.trim() };
    if (!saveOrder(buyer, lines, state.products, state.offers)) {
      setSaveError("ذخیره سفارش در مرورگر انجام نشد. دوباره تلاش کنید.");
      return;
    }
    clear();
    notyf.success("سفارش آزمایشی ثبت شد.");
    void navigate({ to: "/", replace: true });
  }

  return (
    <main className="checkout-page">
      <Link className="page-back-link" to="/cart">بازگشت به سبد</Link>
      <h1>تسویه‌حساب</h1>
      {state.status === "loading" && <p role="status">در حال بارگذاری...</p>}
      {state.status === "error" && <div role="alert"><p>{state.message}</p><button type="button" onClick={retry}>تلاش دوباره</button></div>}
      {(state.status === "empty" || lines.length === 0) && <p>سبد خرید شما خالی است. <Link to="/">بازگشت به فروشگاه</Link></p>}
      {state.status === "success" && lines.length > 0 && <>
        <p>مجموع سبد: <strong>{cartTotal(lines, state.products, state.offers).toLocaleString("fa-IR")} تومان</strong></p>
        <p>این سفارش آزمایشی فقط در همین مرورگر ذخیره می‌شود.</p>
        <form onSubmit={submit} noValidate>
          <div><label htmlFor="buyer-name">نام</label>
            <input id="buyer-name" ref={name} autoComplete="name" value={values.name}
              onChange={(event) => change("name", event.target.value)} aria-invalid={submitted && !!errors.name}
              aria-describedby={submitted && errors.name ? "name-error" : undefined} />
            {submitted && errors.name && <p id="name-error" role="alert">{errors.name}</p>}</div>
          <div><label htmlFor="buyer-mobile">موبایل</label>
            <input id="buyer-mobile" ref={mobile} type="tel" inputMode="tel" autoComplete="tel" value={values.mobile}
              onChange={(event) => change("mobile", event.target.value)} aria-invalid={submitted && !!errors.mobile}
              aria-describedby={submitted && errors.mobile ? "mobile-error" : undefined} />
            {submitted && errors.mobile && <p id="mobile-error" role="alert">{errors.mobile}</p>}</div>
          <div><label htmlFor="buyer-address">نشانی</label>
            <textarea id="buyer-address" ref={address} autoComplete="street-address" value={values.address}
              onChange={(event) => change("address", event.target.value)} aria-invalid={submitted && !!errors.address}
              aria-describedby={submitted && errors.address ? "address-error" : undefined} />
            {submitted && errors.address && <p id="address-error" role="alert">{errors.address}</p>}</div>
          {saveError && <p role="alert">{saveError}</p>}
          <button type="submit">ثبت سفارش</button>
        </form>
      </>}
    </main>
  );
}
