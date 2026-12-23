def draw(page, mock):
    A, B, Y, BG, INK = ("#7a1f3d","#ffffff","#ffd66b","#fff7f8","#2a1a1f") if mock else ("#555","#fff","#ddd","#fff","#000")
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" font-family="Sarabun"><rect width="390" height="844" fill="{BG}"/>']
    def box(y, h, fill=B, x=16, w=358): out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}" stroke="{A}"/>')
    def text(s, y, x=32, c=INK, size=16, anchor="start"): out.append(f'<text x="{x}" y="{y}" fill="{c}" font-size="{size}" text-anchor="{anchor}">{s}</text>')
    def button(s, y): box(y, 52, A); text(s, y+32, 195, "#fff", 17, "middle")
    box(0, 60, A, 0, 390); text("STVC New Year Treats", 37, 195, Y if mock else "#fff", 18, "middle")
    if page == 1:
        text("เลือกขนมปีใหม่", 100, 16, size=24)
        for i,(n,q) in enumerate([("เค้กเนยสด 350",1),("คุกกี้เนย 180",2),("บราวนี่ 150",0)]):
            y = 120+i*88; box(y, 76); text(n, y+44)
            for x,s in [(214,"−"),(266,str(q)),(318,"+")]:
                box(y+14, 48, B if x==266 else Y, x, 44); text(s, y+44, x+22, anchor="middle")
        text("วิธีรับสินค้า", 412, 16)
        box(426, 48, A, 16, 175); text("รับที่จุดจำหน่าย", 456, 103, "#fff", anchor="middle")
        box(426, 48, B, 199, 175); text("จัดส่ง (+50)", 456, 286, anchor="middle")
        for y,s in [(488,"ชื่อผู้สั่ง"),(548,"เบอร์โทร")]: box(y, 48); text(s, y+30)
        text("ยอดรวม 710 บาท", 640, 16, size=20); button("ดูสรุปยอด", 660)
    elif page == 2:
        text("สรุปยอดและการชำระ", 100, 16, size=24); box(120, 390)
        rows = [("เค้กเนยสด × 1","350"),("คุกกี้เนย × 2","360"),("ยอดรวมสินค้า","710"),("ส่วนลด 10%","-71"),("ค่าจัดส่ง","0"),("ยอดสุทธิ","639"),("มัดจำ 50%","320"),("ยอดคงเหลือ","319")]
        for i,(a,b) in enumerate(rows): text(a, 156+i*44); text(b+" บาท", 156+i*44, 358, anchor="end")
        button("ยืนยันคำสั่งซื้อ", 540); text("แก้ไขรายการ", 625, 195, anchor="middle")
    else:
        box(130, 100, Y, 145, 100); text("ไอคอน", 186, 195, anchor="middle")
        text("รับคำสั่งจองแล้ว", 280, 195, size=24, anchor="middle")
        box(310, 100, Y); text("รหัสคำสั่งซื้อ", 345, 195, anchor="middle"); text("STVC-2027-000001", 385, 195, size=24, anchor="middle")
        text("สถานะ: รอชำระมัดจำ 320 บาท", 460, 195, anchor="middle"); text("ยอดคงเหลือ 319 บาท", 495, 195, anchor="middle")
        button("สั่งรายการใหม่", 530)
    return "".join(out)+"</svg>"

import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
for p,n in enumerate(["order","summary","confirm"],1):
    for kind in ["wireframe","mockup"]:
        open(f"{kind}-{p}-{n}.svg","w").write(draw(p, kind=="mockup"))
