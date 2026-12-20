// Short book summaries. Each book is a few idea cards, written in our own words.
// To add a book, copy a block. Card ids must be unique.
window.BOOKS = [
  { id: "atomic-habits", title: "Atomic Habits", author: "James Clear", color: "#c9a6e0", cards: [
    { title: "Tiny changes add up.", body: "Getting 1% better each day looks like nothing on day one. Over a year, the small gains compound into a big difference, just like money in a savings account.", try: "Pick one habit you can improve by a tiny amount today." },
    { title: "Systems beat goals.", body: "Winners and losers often have the same goals. What sets them apart is the daily system they follow. Fix the process and the results follow.", try: "Rewrite one goal as a daily routine, like \"study 30 minutes after dinner\"." },
    { title: "Become the person, not the result.", body: "Lasting habits come from identity. Instead of \"I want to run a marathon\", think \"I'm a runner\". Each small action is a vote for who you are becoming.", try: "Finish this: \"I am the kind of person who...\"" },
    { title: "Make it obvious, attractive, easy, satisfying.", body: "Clear's four laws of behaviour change: put cues where you'll see them, pair habits with things you enjoy, reduce friction, and reward yourself right away.", try: "Put the thing you need for a good habit somewhere you'll see it tomorrow morning." },
    { title: "Never miss twice.", body: "Missing one day happens to everyone. The danger is missing two in a row, because that's how a new pattern starts. Get back on track the very next day.", try: "If you skipped a habit yesterday, do a tiny version of it today." }
  ]},
  { id: "mans-search", title: "Man's Search for Meaning", author: "Viktor E. Frankl", color: "#d9b35b", cards: [
    { title: "Written after the camps.", body: "Viktor Frankl was a psychiatrist who survived Nazi concentration camps. He noticed that the prisoners who held on to a sense of purpose often coped better than others.", try: "Think of one thing that gives your days purpose right now." },
    { title: "The last freedom.", body: "Frankl wrote that everything can be taken from a person except one thing: the freedom to choose their attitude in any situation.", try: "In one hard moment today, pause and choose how you want to respond." },
    { title: "Three places to find meaning.", body: "Frankl saw meaning coming from the work we do or create, from love and connection with others, and from the courage we bring to suffering we can't avoid.", try: "Name one person, one task and one struggle that matter to you." },
    { title: "A why makes the how bearable.", body: "Frankl often quoted Nietzsche: someone with a why to live for can bear almost any how. A reason that matters to you turns hardship into something you can carry.", try: "Write the reason behind the hardest thing you're working on." },
    { title: "Life asks the questions.", body: "Instead of asking what we expect from life, Frankl suggested asking what life expects from us, and answering through our actions each day.", try: "Ask yourself: what is today asking of me?" }
  ]},
  { id: "meditations", title: "Meditations", author: "Marcus Aurelius", color: "#d9b35b", cards: [
    { title: "A diary never meant to be read.", body: "Marcus Aurelius was a Roman emperor. Meditations is his private notebook, written to remind himself how to stay calm, fair and kind under huge pressure.", try: "Write three lines to yourself about how you want to act this week." },
    { title: "Expect difficult people.", body: "He prepared each morning for rude and selfish people, reminding himself they act from ignorance, and that he could still respond well.", try: "Decide now how you'll respond to one difficult person you'll meet." },
    { title: "It's your judgement that hurts.", body: "He reminded himself that things don't touch the mind by themselves. Our view of events is what disturbs us, and we can change that view.", try: "Separate what happened from the story you told yourself about it." },
    { title: "Do the next right thing now.", body: "Life is short, he wrote, so do each task as if it were your last: with focus, without rushing, without pretending.", try: "Give your next task your full attention, phone away." },
    { title: "See it from above.", body: "He often imagined the whole world from high up, and the vastness of time. From there, today's worries shrink to their real size.", try: "Picture today's problem from a plane window. How big is it?" }
  ]},
  { id: "psychology-of-money", title: "The Psychology of Money", author: "Morgan Housel", color: "#9fcf86", cards: [
    { title: "Behaviour beats brains.", body: "Doing well with money depends less on how smart you are and more on how you behave: patience, calm and avoiding big mistakes.", try: "Notice one money decision this week that you made from emotion." },
    { title: "Time is the magic.", body: "Compounding needs time more than anything. Small amounts saved early and left alone for years can grow more than large amounts saved late.", try: "Set up one small automatic saving, however little." },
    { title: "Know what is enough.", body: "Housel warns that always wanting more can push people into risks they never needed to take. Knowing what is enough is a kind of wealth.", try: "Write down what \"enough\" would look like for you right now." },
    { title: "Leave room for error.", body: "Plans rarely go exactly as expected. Savings give you room to survive surprises without panic, and that calm is worth a lot.", try: "Work out how many weeks your savings would cover your basics." },
    { title: "Real wealth is what you don't see.", body: "Expensive cars and clothes show money spent, not money kept. Real wealth is the savings and choices no one can see.", try: "Before your next non-essential buy, wait two days." }
  ]},
  { id: "deep-work", title: "Deep Work", author: "Cal Newport", color: "#7fc8b4", cards: [
    { title: "Deep beats busy.", body: "Newport separates deep work, which is focused, hard thinking, from shallow work like email and small tasks. Deep work creates the most value and is becoming rare.", try: "List which of today's tasks are deep and which are shallow." },
    { title: "Make focus a routine.", body: "Instead of waiting for focus to arrive, schedule it: the same place, time and rules each day, so starting becomes automatic.", try: "Block the same 60 minutes tomorrow for focused work." },
    { title: "Get comfortable with boredom.", body: "If you reach for your phone every time you're bored, your mind forgets how to focus. Practise sitting with small moments of boredom.", try: "Wait in a queue today without taking out your phone." },
    { title: "Judge your tools.", body: "Newport suggests keeping a tool, like a social app, only if its benefits clearly outweigh what it costs your time and attention.", try: "Pick one app and ask: does it truly help my goals?" },
    { title: "Shut down at the end of the day.", body: "A short shutdown routine, checking tasks and planning tomorrow, lets your mind fully rest in the evening instead of chewing on work.", try: "Tonight, write tomorrow's top three tasks and say \"done for today\"." }
  ]},
  { id: "mindset", title: "Mindset", author: "Carol S. Dweck", color: "#c9a6e0", cards: [
    { title: "Fixed or growth?", body: "Dweck describes two mindsets. With a fixed mindset, you believe ability is set. With a growth mindset, you believe it grows with effort and learning.", try: "Notice one area where you think \"I'm just not good at this\"." },
    { title: "Praise the effort.", body: "Her research found that praising effort and strategy, rather than talent, helped children take on harder challenges and keep going.", try: "Next time you praise someone, name the effort they put in." },
    { title: "Failure is information.", body: "In a growth mindset, a setback shows what to work on next. It says nothing final about who you are.", try: "Take one recent mistake and write what it taught you." },
    { title: "The power of \"yet\".", body: "Adding \"yet\" turns a dead end into a path: \"I can't do this yet.\" It reminds you that you're still learning.", try: "Finish one \"I can't...\" thought today with \"...yet\"." },
    { title: "Everyone is a mix.", body: "Nobody has a growth mindset all the time. Stress or criticism can trigger fixed thinking. Noticing your triggers is the first step.", try: "Write down one situation that makes you feel you're \"not enough\"." }
  ]}
];
