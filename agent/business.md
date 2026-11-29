# Business details

## Company

- **Name:** Sultan Property & Investment (logo text: "SULTAN / Property & Investment")
- **Positioning:** Property, investment and professional consultation for Bangladeshis living abroad (expatriates).
- **Markets:** Clients can buy or invest **in Bangladesh and outside Bangladesh** (for example Portugal).
- **Offices:**
  - Dhaka: 18/A Baburpara, Uttarkhan, Dhaka-1230, Bangladesh
  - Lisbon: Rua Velas Torres 22, Lisbon, Portugal

## Revenue and service model

The business has several income streams. All of them should be visible on the site:

1. **Property purchase:** verified apartments and property in Bangladesh and abroad.
2. **Land and property leasing:** leasing land or property to clients for steady income.
3. **Gold investment.**
4. **Commodities and index investments.**
5. **Professional consultation:** trading and investment guidance. The **first consultation is free**. This is a key selling point; highlight it.
6. **Career coaching.**

Clients can buy physical assets (property, land, gold) and also pay for consultations.

## Primary call to action

"Book a free consultation" on WhatsApp. Every page section should make the next step obvious, and nearly all buttons open WhatsApp (some with a pre-filled message).

## Contact

Source of truth: [`src/lib/contact.ts`](../src/lib/contact.ts).

- WhatsApp / phone: +351 910 481 951 (`https://wa.me/351910481951`)
- Email: shnartho@gmail.com
- Facebook: https://www.facebook.com/profile.php?id=61588001652612

## Team

| Name (EN / BN) | Role | Photo |
| --- | --- | --- |
| Shahadat Nayem / শাহাদাত নাঈম | **CEO & Lead Consultant** | `public/team/CTO.jpg` |
| Roxy Patwary / রক্সি পাটোয়ারী | Chief Operating Officer | `public/team/COO.jpg` |
| Md. Riaz Mahmud / মো. রিয়াজ মাহমুদ | Chief Financial Officer | `public/team/CFO.jpg` |
| Kamrul Hasan Shakil / কামরুল হাসান শাকিল | Chief Legal Officer | `public/team/CLO.jpg` |

**Shahadat Nayem is the featured person.** He is the CEO and lead consultant: a senior software engineer with **6+ years** of experience giving professional consultation, career coaching and trading/investment guidance. He has his own spotlight section (`ConsultantSection`). The photo file is still named `CTO.jpg` from his previous title; renaming it is optional.

## Current offers

### Hot deal: land for lease in Portugal (`LeaseDealSection`)

- Listing type: land for rent / lease (জায়গা ভাড়া দেওয়া হবে)
- Location: 1 hour from Lisbon, Portugal
- Area: 1.2 hectares
- Electricity: available
- Water: available
- Soil and terrain: fertile, flat land
- Access: next to the main road
- Price: bargain, negotiable. Visitors should contact directly on WhatsApp or by phone.
- Photo: `public/land/lease-land.jpg` (original cropped to remove the photographer's shadow)

### Featured properties in Dhaka (`PropertiesSection`)

| Property | Location | Market price | Our price | Beds | Area (sqft) | Rental yield | Value growth |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gulshan Luxury Apartment | Gulshan-2 | ৳65 Lakh | ৳55 Lakh | 3 | 2,100 | 8–10% | 12–15% |
| Bashundhara Modern Apartment | Bashundhara R/A | ৳75 Lakh | ৳65 Lakh | 4 | 3,200 | 7–9% | 10–13% |
| Motijheel Premium Apartment | Motijheel | ৳75 Lakh | ৳65 Lakh | 2 | 1,800 | 9–11% | 14–17% |

The images are crops of sales flyers (`src/assets/property-*-card.jpg`). Real, text-free photos would improve the site.

## Headline stats (hero)

15+ years of experience, 500+ satisfied clients, 200+ completed projects, 2 international offices. These are owner-provided marketing numbers; do not change them without confirmation.

## Testimonials

Each card shows a service tag and a country flag:

- Mahmudul Hasan (Lisbon, Portugal): leased land near Lisbon. Tag: Land lease.
- Tanvir Ahmed (Warsaw, Poland): consultation on Bitcoin and gold investment. Tag: Investment consultation.
- Rasheda Begum (New York, USA): bought an apartment in Dhaka from abroad. Tag: Property purchase.

## International presence

A flag strip under the hero ("Trusted by clients in") lists Bangladesh, Portugal, United Kingdom, Poland, USA and UAE. The list lives in `src/lib/countries.ts`; add a country there and register its flag in `src/components/Flag.tsx`.
