-- Mareşal: remove "Yazılım" (software) – the company does not offer a software service
update public.about_content set content = (
  replace(replace(replace(replace(replace(replace(replace(content::text,
    'Mühendislik, alüminyum, geri dönüşüm ve yazılım alanlarında', 'Mühendislik, alüminyum ve geri dönüşüm alanlarında'),
    'mühendislik danışmanlığı, metal geri dönüşüm ve endüstriyel yazılım çözümleriyle', 'mühendislik danışmanlığı ve metal geri dönüşüm çözümleriyle'),
    'Mühendislik bilgimiz, geri dönüşüm ve yazılım yetkinliklerimizle', 'Mühendislik bilgimiz ve geri dönüşüm yetkinliğimizle'),
    'sürdürülebilir ve dijital çözümler sunan', 'sürdürülebilir çözümler sunan'),
    '{"label": "İş Kolu", "value": "4"}', '{"label": "İş Kolu", "value": "3"}'),
    '"title": "Dijital Çözümler"', '"title": "Zamanında Teslimat"'),
    'Stok, sipariş ve üretim takibini kolaylaştıran, işletmeye özel yazılımlar geliştiriyoruz.', 'Ankara deposundan korumalı ambalajla, planlı ve zamanında sevkiyat yapıyoruz.')
)::jsonb
where id = 1;

delete from public.gallery_images where cat = 'Yazılım';

select
  (select count(*) from public.gallery_images) as gallery,
  (select count(*) from public.gallery_images where cat = 'Yazılım') as yazilim_gallery,
  (select position('yazılım' in lower(content::text)) + position('dijital' in lower(content::text)) from public.about_content where id = 1) as about_mentions,
  (select content->'stats'->0->>'value' from public.about_content where id = 1) as is_kolu;
