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

  { type: 'photo', imgs: [24, 1], spaced: true, caps: ['first picture I took of you, on such an important day!', 'and our first picture together!'], layout: 'stack', html: '', after: `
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

  { type: 'photo', imgs: [31, 81, 69, 'selfie'], layout: 'stack', html: '', after: `<h2 class="anim">We parted ways for our own trips for a few weeks…</h2>` },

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
  { type: 'photo', imgs: ['kathmandu'], dream: true, html: `<h1 class="anim">I want to go to Kathmandu with you</h1>` },
  { type: 'photo', imgs: ['goldcoast'], dream: true, html: `
    <h2 class="anim">I want to visit Australia with you and work there!</h2>
    <p class="anim">And know how it feels to get paid so much per hour!</p>
    <p class="hand big anim">I want to feel a long summer!</p>` },
  { type: 'photo', imgs: ['lombok'], dream: true, html: `<h2 class="anim">I want to go to a tropical island in the Philippines and see you enjoy doing more diving!</h2>` },
  { type: 'photo', imgs: ['china'], dream: true, html: `<h2 class="anim">I want to visit the futuristic and also the rural China with you!</h2>` },
  { type: 'photo', imgs: ['montblanc'], dream: true, html: `<h2 class="anim">To do the Tour du Mont Blanc next to you!</h2>` },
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
   The final letter, written by Germán.
   Each line becomes a paragraph. Empty lines are ignored.
   --------------------------------------------------------- */
window.LETTER = {
  greeting: '',
  body: `
My mind has been wandering. Wondering about love. You, better than anyone, know this happens to my mind sometimes. And I don't think there is anything wrong with it, I just gotta use what I was born for, and I understand that it is this mind and nothing else that makes me the person writing these lines.

So, I have been wondering about love. Not just any kind, but the romantic, intense and dangerous love you can feel for some person, that includes the so-called butterflies, the dumb smiles for no reason and the feeling that everything is gonna be alright next to that person.

From all the kinds of unexplainable love, this romantic one is the most impressive. Give a thought to it: to feel the caring need to be with someone, to protect, to help, to impress and to make some other human being feel good next to you. And you have nothing in common with that human being. You have never read each other's minds or found any red thread that brought you both together. It is a coincidence, where two different beings see something in each other that feels as magical as fairy tales, enough to make us think there is some kind of unexpected fate that plays with us to bring us together.

It also brings the strongest emotions of them all, the highest of the peaks and the lowest of the lows. Emotions so potent they make mankind write a million songs in its name and write down how it feels in thousands of stories.

I know how our society has affected our idea of relationships. Choose one person. Have a good time. Move in together. Marry each other in a ceremony. Have kids. Be nice to each other, responsible, faithful. Until death do us part. Again. Choose one person, for life.

Maybe I just don't have the mental broadness to see further than this schedule, but I am pretty sure I want to choose one person and no more. Because the person I choose is so impressive by herself, it's more than good enough to choose her for a whole life.

It turned out that I was born male. That I was attracted to girls for as long as I can remember. That I got interested in sports when I reached my teenage years. That I desired one woman and no more. That I didn't want to openly flirt and hang around girls like a fly. That I felt the urge to go really far across our blue planet and cross its vast surface in a plane. That the manager of the villa was Spanish, and that I walked through that red main door without looking back because they didn't hire me at a random marketing agency in Dunedin. That because of my previous and short stays in other woofings, I chose to stay in this one more than one month, which was usually enough. That I decided it was time to go to the gym again. All these small but crucial steps, plus all of the small and important steps that you took to be in the same time and space as me, too.

All those coincidences have brought me what nowadays is my biggest source of joy. You, and the relationship I have with you. And that strange feeling of romantic love I talk about is nothing but the biggest present I have ever received from life. For it is not only luck to be able to feel love, and be loved, but to be able to see it grow, and last over time. And I hope this present lasts for the rest of my life, for which I will need plenty more luck.

You have seen amazing sides of me. I can gladly say, and I believe without being too proud about it, that I behave nicely, respectfully, and I have a special focus on making people comfortable and giving each person a moment. That I care for others and for me, that I have plenty of good habits in my everyday life, and in my actions. I can proudly say that my mind works, for I would not be able to write this myself if this wasn't the case. That I am able to love and to put myself in the shoes of others, which is not such a common finding.

You have also seen sad and annoying sides of me that no one else has. You have witnessed how easily distracted I get. How I forget and misunderstand. How I act proud like a king, and get grumpy like an old man. How I mess up. How I am lost sometimes, how I obsess over some stubborn ideas, or how I fail to communicate everything that is in my mind when I should.

Not perfect, not a disaster. But I hope perfect enough to renew our contract today, on our nine months anniversary.

I ask you to stay with me and by my side for years, to see us grow next to each other, make our dreams come true and support each other in the good and the bad, not knowing what is to come.

For I love you as no one does. For I claim you as the woman I want to be with. For I promise my word is true, and my feelings are honest. For I see in you the closest thing to perfection, the best of humankind, and the best of whatever created us. For your eyes have no equal in beauty, your appearance has no match, your body no competitor except your own future version of it. For your empathy and care have no limits, your heart is as big as it gets, and you, oh you, are the most honest, kind, thoughtful and impressive human being I have met. For you have shown me too many times that you can see further than I do, that you can make the biggest of efforts for me and others, and that you are as wise as someone with a hundred lives could get.

For I love you as you are. And I hope you do too. And I wish that anytime you need to remind yourself, you can read this line and know that you, only you, and forever you, hold my little Spanish heart.`,
  signature: 'Germán',
};
