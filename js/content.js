/* =========================================================
   All the words and photos of the journey.
   Photos live in /img/<number>.jpg
   ========================================================= */
window.SLIDES = [
  { type: 'title' },

  { type: 'text', couple: true, html: `
    <p class="lead anim">I want you to sit down and be ready, because this is gonna take a while.</p>
    <p class="anim">I thought I could use my experience building websites to do something special. Different from a normal letter or another present.</p>
    <h2 class="anim">This is my letter for you, mi amor</h2>
    <p class="hand anim">I hope you enjoy it ♡</p>` },

  { type: 'photo', imgs: [30], layout: 'split', solo: true, html: `
    <h2 class="anim">This was me before you:</h2>
    <p class="anim">Single, with dreams of travelling and meeting people. A good, nice and honest guy, not knowing how his life would change.</p>
    <p class="anim">A little bit lonely, wondering if one day someone would see him for who he is, if someone would feel something for him, or if he would ever feel love and understand what other people meant by it.</p>
    <p class="anim">I was happy, but I had never felt what love is. What having someone next to you means. What counting on another person means, or sharing your life fully with someone.</p>
    <p class="anim">Thank God I took the decision to go to New Zealand, across the world, to travel and push myself further, to go far from my town, because I could not even start to imagine what I would get from this.</p>
    <p class="hand big anim">And after three months of travelling the North Island…</p>` },

  { type: 'photo', imgs: [9], layout: 'stack', html: `
    <h2 class="anim">The day I set my first foot on the South Island, I met the most important woman of my life.</h2>
    <p class="hand big anim">Here ↓</p>`, after: `
    <p class="anim">In that same living room. The same one where we cooked for each other, watched movies and kissed for the first time.</p>` },

  { type: 'text', couple: 'walk', html: `<h1 class="anim">Let's see what happened after!!!</h1>` },

  { type: 'photo', imgs: [40], html: `<h2 class="anim">I went to this place because you recommended it to me!</h2>` },

  { type: 'text', zzz: true, html: `<h1 class="anim">You weirdly asked me how I slept…</h1>` },

  { type: 'photo', imgs: [72], html: `<h2 class="anim">Here you were saying how <span class="shout">HANDSOME</span> I was!</h2>` },

  { type: 'photo', imgs: [78], html: `
    <h2 class="anim">I saw a rainbow with you!</h2>
    <p class="anim">I started knowing you and seeing that you are not only the best looking ever, but such an interesting person. I started being curious about you, and thinking differently the more I talked with you.</p>` },

  { type: 'photo', imgs: [46], html: `
    <h2 class="anim">Another hike with you!</h2>
    <p class="anim">Here we talked about addictions and why we came to NZ, and it was such a good talk on the way down!</p>` },

  { type: 'photo', imgs: [24, 1], caps: ['first picture I took of you, on such an important day!', 'and our first picture together!'], layout: 'stack', html: '', after: `
    <p class="anim">That day I saw you on that swing… and I just thought we were the most perfect thing I ever laid my eyes upon.</p>
    <p class="anim">I wish I could have a perfect picture of how you shined in that intimate moment that was just so special for both of us.</p>` },

  { type: 'photo', imgs: [23], html: `
    <h2 class="anim">That special night when you stayed late to watch this movie!</h2>
    <p class="hand anim">(at least you didn't throw the tea on yourself like in others…)</p>` },

  { type: 'photo', imgs: [15], html: `
    <h2 class="anim">The day I made croquetas was the day of our first kiss.</h2>
    <p class="hand big anim">Already ordering me around to kiss you…</p>` },

  { type: 'photo', imgs: [43], html: `
    <h2 class="anim">Before you left Picton, I waited for you outside the Irish pub…</h2>
    <p class="anim">I bought these flowers… thank God Lucia saw them and told me they were horrible, and helped me take nice flowers from the Villa garden. My first time giving flowers!! I was so nervous!</p>
    <p class="anim">And I saw you drunk for once!</p>
    <p class="hand big anim">You told me: “I don't want to say it too fast, but I really like you” jeje</p>` },

  { type: 'photo', imgs: [12], html: `<h1 class="anim">And we went to Nelson!</h1>` },

  { type: 'photo', imgs: [36], html: `<h2 class="anim">And you didn't want to take a picture!</h2><p class="hand big anim">Shy Tere!</p>` },

  { type: 'reveal', mode: 'grid', items: [
    { img: 14, cap: 'you and your fear of bridges…' },
    { img: 60, cap: 'before the hike!' },
    { img: 52, cap: 'we saw seals!' },
    { img: 58, cap: 'date! too much food' },
  ] },

  { type: 'photo', imgs: [64], layout: 'stack', html: `
    <h2 class="anim">In this parking lot in Greymouth we said goodbye, not knowing if we were gonna see each other again…</h2>`, after: `
    <div class="poem">
      <p class="anim">And on the way back, during three hours, I could not stop thinking of you.</p>
      <p class="anim">I realised the truth. <strong>I fell in love with Tereza.</strong></p>
      <p class="anim">I felt something I had never felt.</p>
      <p class="anim">I listened to songs that spoke of love, and I found a different meaning in them.</p>
      <p class="anim">Like I never understood what love was until now.</p>
    </div>` },

  { type: 'photo', imgs: [70], html: `<h1 class="anim">And you came back!</h1>` },

  { type: 'photo', imgs: [80], html: `
    <h2 class="anim">And we had a whole future for us!</h2>
    <p class="hand anim">(in this picture you look like you are scared of me)</p>` },

  { type: 'reveal', mode: 'pile', items: [
    { img: 17, cap: 'and we had time together! we lived together!' },
    { img: 8, cap: 'and we chatted and asked questions this day!' },
    { img: 59, cap: 'and we had quesadillas!' },
    { img: 63, cap: 'and it was your birthday!' },
    { img: 22, cap: 'ñam ñam!' },
    { img: 20, cap: 'and we went to the gym together, my gym bro!' },
    { img: 28, cap: 'and… finally… we became boyfriend and girlfriend! So happy!' },
  ] },

  { type: 'photo', imgs: [31, 81, 69], layout: 'stack', html: '', after: `<h2 class="anim">We parted ways for our own trips for a few weeks…</h2>` },

  { type: 'photo', imgs: [41], html: `<h1 class="anim">And finally we were together!!!</h1>` },

  { type: 'photo', imgs: [27], html: `<h2 class="anim">And we were moody because I was scared of diving…</h2>` },

  { type: 'photo', imgs: [49], html: `
    <h2 class="anim">But you helped me, and it was one of the most amazing things I ever did! And I made you laugh underwater!</h2>
    <p class="hand big anim">And the way you look at me… <span class="shout">HOLY SHIT</span></p>` },

  { type: 'photo', imgs: [48, 53], layout: 'stack', html: '', after: `<h2 class="anim">And we had cakes! And ice cream!</h2>` },

  { type: 'photo', imgs: [25, 79, 57, 76], layout: 'stack', html: '', after: `<h1 class="anim">Dreams in real life!</h1>` },

  { type: 'photo', imgs: [38], html: `<h1 class="anim">We started living together!</h1>` },

  { type: 'gallery', imgs: [26, 82, 7, 34, 54, 11, 67, 16, 6, 45] },

  { type: 'gallery', title: 'And we travelled!', imgs: [32, 62, 71, 68, 73, 18, 33, 29, 66, 50, 75] },

  { type: 'photo', imgs: [4], html: `
    <h1 class="anim">This is your boyfriend!</h1>
    <p class="hand anim">btw, I should have said yes to that photo booth picture you wanted on that street in Singapore</p>` },

  { type: 'photo', imgs: [39, 10, 3], layout: 'stack', html: '', after: `<h1 class="anim">And then you came to Spain!</h1>` },

  { type: 'photo', imgs: [19, 61, 51], layout: 'stack', html: '', after: `
    <h2 class="anim">And I went to Czechia! We both met our families!!</h2>
    <p class="hand big anim">Wow! Milestone cleared!</p>` },

  { type: 'photo', imgs: [74, 35], layout: 'stack', html: '', after: `
    <h2 class="anim">And you did the fucking Camino! My god!</h2>
    <p class="hand big anim">And we did a simpa…</p>` },

  { type: 'reveal', mode: 'pile', title: 'And some extras!', items: [
    { img: 55, cap: 'we are so beautiful!' },
    { img: 44, cap: 'and so cute!' },
  ] },

  { type: 'photo', imgs: [5], html: `<h1 class="anim">And we got together again!</h1>` },

  { type: 'photo', imgs: [56, 47, 65], layout: 'stack', html: '', after: `<h1 class="anim">We are always eating…</h1>` },

  { type: 'photo', imgs: [2], html: `<h1 class="anim">For taking more buses with you</h1>` },

  { type: 'steps', html: `
    <h2 class="anim">And that takes us to today.</h2>
    <p class="anim">We have drifted in distance <strong>5 times!</strong> My god, can this stop!</p>
    <h1 class="r hand huge" data-r="1">But…</h1>`, steps: 2 },

  { type: 'beginning', steps: 2 },

  { type: 'photo', imgs: [21], html: `
    <h1 class="anim">I want to live with you!</h1>
    <p class="hand anim">(I put a drawing because idk how our house will be)</p>
    <p class="anim">And… what else…? Where is the fun? Well…</p>` },

  { type: 'text', couple: true, html: `
    <p class="lead anim">I want to be next to you. I want my personal heater. I want my love and darling, my <em>má láska</em>, I want <em>mi amor</em>, mi Tereza.</p>
    <h2 class="anim">But I want to do many things with you… like…</h2>` },

  { type: 'photo', imgs: [13], dream: true, html: `<h1 class="anim">I want to see Mount Fuji with you</h1>` },
  { type: 'photo', imgs: [77], dream: true, html: `<h1 class="anim">I want to try panang curry with you in Thailand</h1>` },
  { type: 'photo', imgs: [37], dream: true, html: `<h1 class="anim">I want to ride a bike with you in Vietnam</h1>` },
  { type: 'scene', scene: 'kathmandu', label: 'Kathmandu', html: `<h1 class="anim">I want to go to Kathmandu with you</h1>` },
  { type: 'scene', scene: 'goldcoast', label: 'Gold Coast', html: `
    <h2 class="anim">I want to visit Australia with you and work there!</h2>
    <p class="anim">And know how it feels to get paid so much per hour!</p>
    <p class="hand big anim">I want to feel a long summer!</p>` },
  { type: 'scene', scene: 'lombok', label: 'Lombok', html: `<h2 class="anim">I want to go to a tropical island like Lombok and see you enjoy doing more diving!</h2>` },
  { type: 'scene', scene: 'china', label: 'Shanghai', html: `<h2 class="anim">I want to visit the futuristic and also the rural China with you!</h2>` },
  { type: 'scene', scene: 'montblanc', label: 'Tour du Mont Blanc', html: `<h2 class="anim">To do the Tour du Mont Blanc next to you!</h2>` },
  { type: 'scene', scene: 'gym', label: 'our gym', html: `<h1 class="anim">Also… you and me… here!</h1>` },

  { type: 'countries', list: ['Malaysia', 'Iceland', 'Norway', 'Slovakia', 'Greece', 'Italy', 'France', 'Costa Rica', 'Argentina', 'Chile', 'Ecuador', 'Kazakhstan', 'Georgia', 'Turkey', 'Morocco'] },

  { type: 'list', items: [
    'I want to read next to you every night before sleeping. I want to kiss you goodnight and hug you before going to sleep.',
    'I want your warmth when it is cold.',
    'I want to cook with you and for you. I want to try your cooking, even if you are just trying a new brownie or scones recipe.',
    'I want to see you rating coffee.',
    'I want to brush my teeth next to you and finish earlier.',
    'I want to give you more of my shirts.',
    'I want to go on more early hikes with you.',
    'I want to watch more shows with you, and more documentaries.',
    'I want to hold your hand more. Longer.',
    'I want to try new food with you, forever.',
  ] },

  { type: 'letter' },
];

/* ---------------------------------------------------------
   The final letter. Germán: this is only a draft —
   rewrite it with your own words, it is yours ♡
   Each line becomes a paragraph. Empty lines are ignored.
   --------------------------------------------------------- */
window.LETTER = {
  greeting: 'Má lásko, mi amor, my Tereza,',
  body: `
Nine months. It sounds like a short time, but when I look back at everything we have lived, it feels like a whole life. A life I didn't even know I was missing until that day in that living room.

Before you, I thought I knew what being happy was. Then you came, with your smile, your curiosity, your shyness in pictures and your bravery on top of mountains, and you showed me something completely new. You taught me what it means to count on someone, to miss someone, and to choose someone every single day.

We have been far from each other five times already, and every time it hurts. But every time we find our way back, I am more sure: it's you. It has been you since that day on the swing.

Thank you for helping me when I am scared, for laughing with me underwater, for every coffee you rate, every hike, every bus and every quesadilla. Thank you for coming to Spain, for letting me into your Czech world, and for walking the Camino with that strong, stubborn heart of yours.

I don't know exactly where we will live, or which country will be next. But I know who I want next to me when I find out.

This is only the beginning.

I love you. More than any song ever managed to say.`,
  signature: 'Yours, always,\nGermán',
};
