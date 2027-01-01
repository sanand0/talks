# Sources and links: Maps, Delimitation, and Gerrymandering with Python

Checked on 31 December 2026.

## The talk

- **Video embedded on the page:** https://youtu.be/ql3Kz8ZjhRg, Python India's upload, 16 Nov 2019, 25:35.
- **Alternate upload:** https://youtu.be/whZDoxyOBZc, a copy on Anand's channel. It has its own row in `config.json`, left as it was. Not embedded; its captions were used to check quotes.
- **Slides, notebook and maps:** https://github.com/sanand0/pycon2019 · **Reshaper code:** https://github.com/sanand0/reshaper. The slides give the old `gramener` addresses.
- **Proposal:** https://in.pycon.org/cfp/2019/proposals/maps-delimitation-and-gerrymandering-with-python~bWJWa/ (28 Jun 2019)
- **Schedule:** https://in.pycon.org/2019
- **Anand's own write-up, 15 Aug 2021:** https://www.s-anand.net/blog/maps-delimitation-and-gerrymandering/
- **Audio:** https://github.com/sanand0/talks/releases/download/talks/2019-10-12-pycon-india-maps-gerrymandering.opus. **Pending:** returns 404 until the file is uploaded at publishing time.

## Facts from 2018 and 2019

- The Hindu, 8 May 2018, Afshan Yasmeen: https://www.thehindu.com/elections/karnataka-2018/karnataka-elections-2018-the-spin-around-the-muslim-vote/article23806580.ece. Credits "Gramener.com and The Hindu data team". The web version has no map.
- Karnataka by religion, Census 2011: https://www.census2011.co.in/data/religion/state/29-karnataka.html
- AIMIM backs the JD(S), 16 Apr 2018: https://www.business-standard.com/article/news-ani/aimim-to-support-jds-in-karnataka-polls-118041600405_1.html (refuses automated checks, 403)
- AIMIM fights 44 seats in Maharashtra, Oct 2019: https://maktoobmedia.com/2019/10/19/maharashtra-former-allies-vba-to-contest-all-assembly-seats-mim-in-44-seats/
- How the last commission drew seats: https://india-seminar.com/2008/586/586_documents.htm

## Delimitation in 2026 (not in the talk)

- Commission set up, 30 Dec 2026: [DD India](https://ddindia.co.in/2026/12/centre-constitutes-delimitation-commission-under-justice-satish-chandra-sharma-cec-gyanesh-kumar-named-ex-officio-member/) · [Onmanorama](https://www.onmanorama.com/news/india/2026/12/31/delimitation-commission-constituted-for-lok-sabha-satish-chandra-gyanesh-kumar.html)
- The amendment, explained by PRS: https://prsindia.org/billtrack/the-constitution-132nd-amendment-bill-2026
- Both sides of the argument: [india.com](https://india.com/news/india/delimitation-commission-formed-ex-sc-judge-satish-sharma-to-head-panel-cec-gyanesh-kumar-named-member-to-redraw-lok-sabha-assembly-constituencies-8558354) (refuses automated checks, 403) · [IIP Maps](https://iipmaps.com/blog/delimitation-bill-2026-seats-state-wise/)

## Method and maps today (not in the talk)

- GeoPandas `sjoin`: https://geopandas.org/en/stable/docs/reference/api/geopandas.sjoin.html · `overlay`: https://geopandas.org/en/stable/docs/user_guide/set_operations.html
- Tobler, for area-weighted and land-cover interpolation: https://pysal.org/tobler/stable/
- Ecological fallacy: https://en.wikipedia.org/wiki/Ecological_fallacy
- PIN code boundaries published, 27 May 2025: https://pib.gov.in/PressReleasePage.aspx?PRID=2131707 · reported missing, May 2026: https://groups.google.com/g/datameet/c/8iWJIsK-Y0w. One user's report.
