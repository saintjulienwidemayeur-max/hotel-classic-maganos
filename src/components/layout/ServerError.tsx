/**
 * Plain "500 | Internal Server Error" screen, styled like a stock system error:
 * no branding, no navigation, nothing to click. While it is shown, nothing can be
 * saved, edited or checked out.
 */
export function ServerError({ digest }: { digest?: string }) {
  return (
    <div className="sys-error">
      <style>{`
        .sys-error{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:#fff;color:#000;font-family:system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
        .sys-error h1{display:inline-block;margin:0 20px 0 0;padding:0 23px 0 0;font-size:24px;font-weight:500;vertical-align:top;line-height:49px;border-right:1px solid rgba(0,0,0,.3)}
        .sys-error h2{font-size:14px;font-weight:400;line-height:49px;margin:0}
        .sys-error p{margin:12px 0 0;font-size:12px;opacity:.55}
        @media (prefers-color-scheme:dark){.sys-error{background:#000;color:#fff}.sys-error h1{border-right-color:rgba(255,255,255,.3)}}
      `}</style>
      <div>
        <h1>500</h1>
        <div style={{ display: "inline-block" }}>
          <h2>Internal Server Error.</h2>
        </div>
      </div>
      {digest && <p>Digest: {digest}</p>}
    </div>
  );
}
