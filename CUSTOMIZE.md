# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this braiding & natural hair studio website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
The styles I do, with their real names: <e.g. medium knotless, feed-in cornrows, starter locs>
How long each one takes me, honestly: <e.g. medium knotless 6 hours, cornrows 1 h 30>
Hair: what is included and what to bring: <e.g. black and dark brown included, other colors bring your own>
How clients should arrive: <e.g. washed, blown out, no oil, old style taken down>
House rules: <e.g. one guest, twenty minutes late at most, call to cancel>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, left portrait: style, left portrait: service, middle portrait: style, middle portrait: service, right portrait: style, right portrait: service
   - Styles: heading, introduction
   - Length guide: heading, text, shoulder, mid-back, waist, hip
   - The day itself: heading, before you come, house rules: heading, house rules
   - Looking after them: heading, advice
   - Questions: heading, questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no licence, certificates, awards, years of experience or number of clients. If your state asks for a license to braid and you hold one, say so in your own words.
- No promise about hair growth, scalp health or how many weeks a style lasts. When to take it down is something to ask in the chair.
- Every price is a starting price, paid in person. The page says that length and thickness are agreed before the first part.
- The people in the sample photographs are invented. Replace them with your own work, with each client's permission, and never show a style as yours that is not.
- The appointment lengths are the real hours in the chair. Change them to your own pace before you publish: the calendar and the height of the bands follow them.
- Sample facts to check: braiding hair included in black and dark brown, kids from five to twelve, about two inches to hold, twenty minutes of waiting, card or cash, notice the day before, the red door.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page finds each style's picture and wall color in its name: *knotless* with *small*; *knotless* or *box braid*; *twist*; *kid* or *child*; *cornrow*, *feed-in* or *stitch*; *loc* or *retwist*. Any other name still gets a band to scale, in the next color and without a picture. Bands are ordered from the longest to the shortest. A service under an hour, such as a consultation, becomes a thin strip. A sentence that starts with **Good for:** is printed on its own line.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- **Hours first:** the length you give a service sets its band on the page and the free times in the calendar. Use your real pace, plus a break after it.
- **Portraits:** Website → First screen. A new portrait replaces ours at once; ask your AI to make its silhouette too, so the word can stand behind the head.
- **Pictures of styles:** Website → Styles. Each one belongs to a kind of style and is found by the service's name.
- **The length guide:** Website → Length guide. If you do not have four matching pictures of your own, keep ours or remove the section.
- **Sample facts:** read House rules and Questions once and correct what is not true for you: hair included, ages, waiting time, how you are paid.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
