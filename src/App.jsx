import React, { useState, useMemo, useEffect } from "react";
import "./App.css";

// Function to check system preference (if no localStorage preference exists)
const getPreferredTheme = () => {
    // 1. Check for stored preference
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
        return storedTheme;
    }
    // 2. Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    // 3. Default to light
    return 'light';
};


export default function App() {
  const pairs = useMemo(
    () => [
  {
    "id": 1,
    "a": "My hometown is a place that perfectly balances comfort and liveliness. It’s not too crowded, yet it has everything you need, from cozy cafes and parks to shopping centers and schools. What I love most about it is the sense of community; people are friendly, and you often see familiar faces wherever you go. There’s a mix of nature and city life, with tree-lined streets and walking trails that make it peaceful, but also plenty of events and local spots that keep it exciting. Growing up there taught me to appreciate simple moments, like watching sunsets from the park or getting ice cream with friends after school. It’s a place that will always feel like home, no matter where I go.",
    "b": "My hometown is a lively city known for its mix of tradition and modernity. It’s filled with green spaces, busy streets, and a constant sense of movement. You can find tech companies and startups right beside small local cafes and markets. What I love most is the diversity, people from all over the country come here to study, work, and build new ideas. It’s a city that feels both calm and full of opportunity."
  },
  {
    "id": 2,
    "a": "My hometown is Yerevan, a charming city full of history and life. The streets are lined with pink stone buildings, and there are plenty of parks, cafes, and places to explore. It’s safe, walkable, and always lively, with friendly people making it feel welcoming. The views of Mount Ararat add a beautiful touch to everyday life. ",
    "b": "My hometown is Yerevan,It's pink city with a lot of beautiful architecture,great views, and a safe environment. There’s always something to do.You can walk throughout the city, enjoy tons of great coffee shops, restaurants, and parks, attend events and meet lovely people, and excellent transportation."
  },
  {
    "id": 3,
    "a": "I'm from Renton, a city just southeast of Seattle, right on the edge of Lake Washington. It’s got this cool mix of nature and industry like, you can hang out at Gene Coulon Beach Park and watch the sunset over the lake, then drive a few minutes and see the Boeing 737 plant, which is a huge part of the local economy. Renton’s pretty diverse and has a strong sense of community. We’ve got events like Renton River Days, which bring people together with food, music, and local art. The Cedar River runs right through town, and there are tons of parks and trails if you're into the outdoors. It’s also more affordable than Seattle or Bellevue, but still close enough to everything. I think that’s part of what makes it a great place to grow up there’s a little bit of everything here.",
    "b": "I come from Renton, Washington. There are many students that live near my community as there are three schools that are walking distance from my home. Though you have to use a car to get to nearby grocery stores, fast-food restaurants, and the local target, many neighborhoods have parks with a playground, a basketball court, and benches which makes a good hangout place. My favorite place from my hometown to go is probably my local boba shop because I love boba so much. I would say my hometown is pretty safe and chill. Though I would say is that my town isn't worth visiting unless you have friends or family that live there."
  },
  {
    "id": 4,
    "a": "Bothell is a city in Washington State that straddles both King and Snohomish counties, and it lies along the Sammamish River near Lake Washington. Incorporated in 1909, it grew from a logging and farming town into a suburban and tech-oriented city. Today it’s home to the University of Washington Bothell and Cascadia College, and it hosts several biotech and high-tech companies. The city has invested in revitalizing its downtown, maintaining parks and trails (like along the Sammamish River), and promoting a mix of urban amenities and natural surroundings. ",
    "b": "Bothell, Wa is my hometown. I’ve lived in Bothell since I was a child. Bothell is a very large area but the area i grew up in had very good food, the teriyaki is very good, and the weather is usually rainy, however the short summer we do have is nearly perfect weather. The area of suburbs I lived in was very diverse and includes people of all different walks of life. Bothell is a great area to start a family and it is a middle ground between the urban area of seattle and rural eastern washington."
  },
  {
    "id": 5,
    "a": "Growing up in Bellevue has felt like the best mix of city life and nature. On one hand, the skyline and busy downtown with places like Bellevue Square make it feel modern and exciting, but just a short drive or even a walk away, there are quiet parks, lakes, and trails that make it easy to escape into nature. I’ve always loved how you can see the mountains in the distance and the way the city feels connected to the outdoors. Bellevue also feels diverse and welcoming, with so many different cultures, foods, and community events that bring people together. To me, it’s a place that feels both full of opportunity and still like home.",
    "b": "My hometown is Bellevue, both an urban and suburban area. At Downtown Bellevue, there are streets full of diverse cultural restaurants and cafes, and a wide selection for shopping. City events are commonly held and bring you a sense of community. There are also several scenic spots for hangouts, such as the many accessible beach parks and mountain trails. There is always something to do in Bellevue, as there is neverending entertainment, restaurants, and lakes to visit, as the city continues to grow. "
  },
  {
    "id": 6,
    "a": "Mercer Island is a scenic, residential island community located in Lake Washington between Seattle and Bellevue, known for its natural beauty, affluence, and strong civic identity. Just over five miles long and two miles wide, Mercer Island is home to around 25,000 residents and is considered one of the most desirable places to live in Washington State. Connected to the mainland by the I-90 floating bridges, it offers quick access to both urban centers while maintaining a peaceful, small-town atmosphere. The island features lush parks, waterfront trails, and preserved open spaces, making it ideal for outdoor enthusiasts. Its neighborhoods range from forested retreats to luxurious lakeside estates, with top-rated schools and a vibrant community life. Historically, Mercer Island was inhabited by the Snoqualmie people before European settlers arrived in the late 19th century. Today, it blends its rich heritage with modern amenities, offering a unique blend of natural serenity and metropolitan convenience that continues to attract families, professionals, and retirees alike.",
    "b": "My hometown is Mercer Island. It is located between Bellevue and Seattle, and sits on Lake Washington. It is approximately 2 miles by 5 miles, and has three main roads: East Mercer Way, West Mercer Way, and Island Crest Way. East and West Mercer Way are both very windy and are on the exterior of the island, running from north to south. There are two QFCs, one Metropolitan Market, a Walgreens, and a CVS on the island. Besides that, there are small local places to eat and a couple of shops. There is one high school, one middle school, and 4 elementary schools within the Mercer Island School District. "
  },
  {
    "id": 7,
    "a": "Madinet Nasr is a large, lively district in eastern Cairo, known for its mix of residential areas, shopping streets, and local culture. It's home to major streets like Abbas El Akkad and Makram Ebeid, lined with cafes, stores, and constant activity. You’ll find everything from big malls like City Stars to quiet neighborhoods. It's a bit chaotic with traffic and noise, but it’s vibrant, diverse, and full of character — a real slice of everyday Cairo life.",
    "b": "My hometown is Madinat Nasr in Cairo Egypt, it’s loud and crowded and full of life. Most of the people are night people so a lot of the crowds appear at night where there are parties, and restaurants open. Although in the morning its not as crowded and almost like a ghost town as most people are still sleeping. The only people awake at this time are people who need to go to work."
  },
  {
    "id": 8,
    "a": "Located in Bogotá’s Puente Aranda district, a central area known for its blend of residential streets, small businesses, and industrial zones. The neighborhood offers good connectivity through public transit and major roads, making it convenient for commuting. Locals enjoy access to nearby shops, eateries, and essential services, with a community vibe that’s both practical and down-to-earth. While safety can vary by block, the area is generally active and well-frequented.",
    "b": "My hometown is the capital of Colombia. Bogota, is a busy place that nobody likes driving through on busy hours. However, the area where my home was at, was always pretty quiet, the people living in it had all been there for a while, most of them had grown up with my dad, so it was expected how Fridays at night were the most loud as they all meet at the store by the corner that sold a little bit of everything. In my hometown, no matter which direction you walked to on the street, you were gonna find a park, and if you walked a little bit further a bigger street full of stores and places to eat was next. There weren't stations, so the weather was unpredictable, but it always had beautiful mornings. "
  },
  {
    "id": 9,
    "a": "If I were writing to you about my hometown, Redmond, Washington, I’d tell you it’s one of those places that somehow feels both calm and alive at the same time. It sits just east of Seattle, tucked between forests and lakes, and if you grew up here, you’d get used to the rhythm of rain on the windows and the smell of evergreens after it stops. Redmond’s the kind of town where tech and nature share the same space — you might pass a line of sleek Microsoft buildings on your way to a trailhead or see people in hoodies and hiking boots heading out for coffee after a day of coding. It didn’t always used to be that way. Long before Microsoft, before the suburbs and traffic, this valley was quiet farmland and logging country. The Sammamish River runs through it like an old vein, and back then, it was lined with salmon and small dairy farms. Now the city’s grown into a hub for innovation, but somehow it’s still kept pockets of that old, green calm — big parks, miles of biking trails, and even a little farm called Farrel-McWhirter where you can still smell hay and hear goats bleating on summer afternoons. Redmond feels international too. Walk through downtown and you’ll hear different languages, smell food from all over the world, and see families from everywhere. It’s a place where kids go to strong schools, where people care about their neighborhoods, and where every spring the cherry trees near City Hall bloom so fully they almost hide the gray skies. Of course, it’s not perfect — the cost of living is steep, traffic is annoying, and the rain can wear you down — but most people who live here don’t really mind. There’s a quiet comfort in knowing that even on the cloudiest day, the mountains are still there behind the mist, waiting for the sun to come back out.",
    "b": "Well, I was born in the Seattle area, but I moved to Redmond when I was 2 and I’ve lived there since. So, I consider Redmond as my hometown. I remember rainy overcast days and running around barefoot in the yard and biking around my neighborhood during the sunny summer months. Where I live, on Union Hill, it’s white-picket fence without the actual fence and instead way more greenery, forest area, and wild animals. Redmond town center was like Disneyland for me. Not sure why. It’s not exactly wonderful and magical, but there was a water thing you could play in and other playgrounds with drum things next to a store called ‘Katanda’ or something that had THE BEST cheese bread stuff to little me. And a froyo spot that shut down like 8 years ago (rip, loved that place). Also, there’s a starbucks on like EVERY corner. I swear theres like 7 starbucks I can think of in Redmond. At home, it was more playing with my sister in the forest with clippers, pretending they were dinos or something and making paths through it (it wasn’t a real forest… it was probably half an acre of salal and blackberry and tree next to our house) while our 2 cats wandered around every now and then. They’re still alive btw!!! Like 8 years old now. And label me weird, but I LOVED when my parents would drive me places and I watched what they did (stop lights, turn signals, gas, brake, lane merging, etc) and idk I think that’s why I can even drive today because I did NOT retain anything from driving school. I went to sped classes because I wouldn’t talk AT ALL except to the teacher and this one lovely friend that I’m still close with… she was deadass like my first friend, we met in kindergarten LOVE HER) and its SHUTTING DOWN SOON like everything is 60% off I’m going to cry when it does. Also, during the time before Christmas, if you walk through certain neighborhoods it smells like AMAZING Indian food like actually so good it smells heavenly. It’s because one of their holidays, I don’t remember which one right now. Idk if it’s Redmond though I don’t remember where that was. 8/10, recommend. "
  },
  {
    "id": 10,
    "a": "My hometown’s this small place tucked between some hills and a river in Washington, and honestly, it’s kind of chill but also a little boring. Most days feel slow; you see the same cars passing by, the same people walking their dogs, and the same gray clouds hanging around like they forgot to leave. There’s a main street with a couple of coffee shops that try really hard to look “aesthetic,” but they’re actually pretty cozy once you’re inside. On clear days, you can see the mountains way off in the distance, and it makes the whole town feel smaller but also peaceful. It’s the kind of place where nothing huge ever happens, but you sort of get used to that quiet rhythm after a while.",
    "b": "My hometown is Mountlake Terrace. Back when I was a kid, MT was a pretty shoddy, poor, and dreary place to live. During the day I would stay at my grandma's daycare, and at night my mom or dad would come pick me up. Back before MT had all the new infrastructure, the new light rail running through it, the new neighborhoods, it was a quiet place. The kind of place where you would know all of your neighbors by name, and arrange playdates with each other's kids. Kick the can in the cul-de-sac, hoops at the decrepit basketball hoop, frisbee, anything to pass the time back then was greatly appreciated. No big news ever happened. No drive-by shootings, no robberies, no kidnappings, nothing. It was simply a town that one might pass through to get to another town; an exceptionally unremarkable place. You might not want to go out of your way to visit Mountlake Terrace, but if you do, it might give you just a bit of that nostalgic feeling that you can't quite describe."
  },
  {
    "id": 11,
    "a": "I grew up in Olympia, Washington, a city that blends natural beauty with a laid-back, artistic vibe. As the state capital, Olympia has a unique mix of government activity and small-town charm. It’s surrounded by lush forests and sits right on the southern tip of Puget Sound, so there’s always water nearby—perfect for kayaking or just enjoying the view. The community is very environmentally conscious and progressive, with a strong emphasis on sustainability and local art. Downtown Olympia is full of quirky shops, cozy cafés, and murals that reflect the city’s creative spirit. It’s also home to The Evergreen State College, which adds a youthful, alternative energy to the area. Overall, Olympia feels like a peaceful, thoughtful place to grow up, with a strong connection to nature and a deep sense of community.",
    "b": "My hometown of Olympia is a hub of various hobbies. Everywhere you look there is a coffee shop with completely full parking lots and busy baristas. The outdoors is a huge part of everyday life, the lush forests and rolling hills right next to the biggest mountains means hiking, biking, and rock climbing are a regular thing. Almost everyone you see owns or will own a flannel or beanie and all collectively agree that I-5 traffic is the worst. Murals on alley walls downtown leave little memories of the artists who made them, and the boats on the pier slowly bobbing up and down create a gentle and serene atmosphere."
  },
  {
    "id": 12,
    "a": "Everett, Washington is a city in Snohomish County known for its mix of waterfront charm and hardworking community spirit. It’s home to the largest public marina on the West Coast, offering beautiful views of the Puget Sound and the Olympic Mountains. Everett is also recognized for its strong aerospace presence, as Boeing’s massive assembly plant attracts workers from all over the region. The city balances industry with recreation, with plenty of parks, coffee shops, and a lively arts scene downtown. What makes Everett unique is its combination of natural beauty, like nearby forests and beaches, with the energy of a growing city that still feels connected to its roots.",
    "b": "I was raised in Everett Washington. It has a pretty big population of over 100,000 people. But I grew up living on the riverside. In a safe neighborhood near Garfield park and Garfield elementary school where I attended. I think it is a nice place to raise a kid. The schools I attended are improving, the elementary school just got a new playground and the middle school was recently remodeled. It's close to the big city Seattle and it has a great view of the mountains and politics. If you are left leaning you will  find  it easier to find similar values within the community. It's filled with culture and you can easily find community. But it has its downsides: the population being very white and privileged. You will be able to tell which neighborhoods are affluent which have been ignored which caused it to become less safe."
  },
  {
    "id": 13,
    "a": "Sammamish is a picturesque suburban city nestled on a plateau east of Lake Sammamish in King County, Washington. Known for its high quality of life, the city boasts stunning natural beauty, characterized by lush green spaces, dense evergreen forests, and numerous parks like Beaver Lake Park and the Sammamish Plateau park. It is primarily a residential community highly sought after for its excellent public school system, making it a popular choice for families. While offering a peaceful, close-to-nature lifestyle with ample outdoor recreation opportunities, Sammamish maintains a convenient proximity to the technology hubs of Redmond and Bellevue, balancing serene living with easy access to major employment centers.",
    "b": "I'm from Sammamish, Washington, a quiet suburban city. My favorite thing about Sammamish is how peaceful it is but not boring. I live very close to Lake Sammamish, which makes it even more special since I don't have to go super far to find a good spot to take a walk or hang out with friends. When the days are warm, the lake gets very busy with boats and people swimming, and in the evenings, it's the perfect place to watch the sunset! The best thing about Sammamish is that it's relatively close to Seattle and Bellevue so you can still enjoy the calmness but also be able to go to your favorite activities. "
  },
  {
    "id": 14,
    "a": "Nova Zagora is a small but historically rich city in southeastern Bulgaria, located in Sliven Province between the larger cities of Stara Zagora and Sliven. Situated in the fertile Upper Thracian Plain, it has long been an important agricultural center known for its vineyards, sunflowers, and fruit production. The city’s roots trace back to prehistoric times, with nearby archaeological sites like the Karanovo Mound providing evidence of one of Europe’s oldest continuously inhabited settlements. Today, Nova Zagora combines its agricultural traditions with light industry and manufacturing, while maintaining a relaxed, rural atmosphere. The town features cultural landmarks such as the Nova Zagora Historical Museum, which showcases artifacts from Bulgaria’s ancient and medieval past. Despite facing population decline in recent decades, Nova Zagora remains a peaceful and culturally significant part of Bulgaria’s Thracian heartland.",
    "b": "My hometown was a pretty small town in Bulgaria called Nova Zagora. In my eyes, my hometown was very convenient and comfortable for me and my family. It has a lot of history, and is in a central/good location for the country. A lot of the people knew and were comfortable with each other, and getting from place to place was really easy and convenient. Most of my family lived there and I was able to see them everyday in a lot of cases which was really comforting and great. My hometown also has a great center/downtown area where there are many restaurants, and café’s, and all of the people in the city could go there and spend the nice days."
  },
  {
    "id": 15,
    "a": "Before moving to Washington, I grew up in Frederick, Maryland. It’s a small town right off the interstate. And though lacking in size, Frederick definitely makes up for it in character. Its downtown is full of ancient brick buildings and local shops that are all bursting with history. Baker Park is one of the town’s centerpieces, with a large, open field dotted with flowers and trees and split from the town on one side by Carroll Creek. It was quieter and more boring there, but the good kind of quiet and boring. People smiled more there, and you could actually take it slow without feeling like you’re falling behind. Now, living in the chaos of Washington’s bigger cities, I find myself going back to those good, quiet memories in my boring hometown of Frederick.",
    "b": "Frederick, Maryland sits in a wide valley surrounded by soft, green hills, with old brick buildings and church spires that rise above its historic downtown. The streets are lined with cozy cafés, family-run shops, and murals that give the town a quiet charm. Carroll Creek winds through the center, bordered by walkways and flowers that make it one of the most peaceful spots I know. The air always seems a little warmer there, filled with the smell of fresh bread from local bakeries and the sound of live music drifting from small restaurants. Living in Washington State now, where everything feels bigger and busier, I sometimes miss how Frederick seemed to move at its own pace—steady, familiar—and full of character."
  },
  {
    "id": 16,
    "a": "I lived in San Jose, California from 2007 to 2014, during a time when the city was rapidly growing and changing. As the heart of Silicon Valley, San Jose was a hub of innovation, filled with tech companies, startups, and a diverse population drawn from all over the world. The city had a unique mix of urban development and suburban neighborhoods, with palm-lined streets, shopping centers, and parks like Almaden Lake and Kelley Park where families gathered on weekends. I remember the mild, sunny weather almost year-round and the vibrant cultural festivals that reflected the city's rich blend of Asian, Latino, and other communities. San Jose felt like a place where tradition and technology coexisted—a dynamic, forward-looking city that still held onto a sense of community and home.",
    "b": "I was born in San Jose, California. I lived there for the first 7 or 8 years of my life. Not able to recall too much about the city, except that the summers were hot and dry, which didn’t help when I was 3 years old. I was hospitalized for 3 days from severe dehydration. Most of my family on my dad’s side lived in or near the city, in fact, the house I grew up in was my grandparents. I miss living near my relatives, something about visiting them every week brought me a lot of happiness as a kid. San Jose is a city in Silicon Valley, a lot of my family members actually had tech jobs in the area. When I turned 8, we moved to Washington, but my parents still took me to California to visit my relatives. My uncle at the time was attending San Jose State University and I remember taking a tour of the campus with him. I visited the city a few weeks before autumn quarter started and found that there were a lot of boba shops. I vividly remember my parents taking me to the Valleyfair mall a lot when I was younger. If the cost of living in California wasn’t so high, I would consider moving back to San Jose to be near my relatives."
  },
  {
    "id": 17,
    "a": "Mill Creek is seriously the best—it's got that sweet spot where you feel totally tucked away in the greenery, but you're not out in the middle of nowhere. It's got a really down-to-earth vibe, and you always run into people at the Town Center grabbing a coffee or chilling by the fountain. Honestly, the best part is probably being surrounded by all those huge, gorgeous evergreen trees and having a ton of walking trails right there. It feels super relaxed and safe, and since we're so close to both the mountains and Seattle, you get the best of both worlds. It’s just a solid, beautiful place to call home.",
    "b": "My hometown is the humble city of Mill Creek, Washington, which is only 20 minutes away on a good day. It’s not a big bustling city like Seattle or Tacoma, but it’s still a nice place to enjoy. One of the best spots to visit is the Mill Creek Plaza—it has a ton of sweet treats! There are also a few trails for those who like to walk, lined with many evergreen trees. Nothing big goes on, so it’s a nice and calm place—you could probably hear a pin drop, sometimes! I enjoy the scenery and the hominess of it all."
  },
  {
    "id": 18,
    "a": "Sammamish, Washington, is a beautiful suburban city located on a plateau east of Seattle. Known for its scenic views, tree-lined neighborhoods, and peaceful atmosphere, Sammamish offers a perfect blend of natural beauty and modern living. The city is surrounded by lakes, including Lake Sammamish, which provides opportunities for boating, swimming, and picnicking. With many parks, excellent schools, and a strong sense of community, Sammamish is often ranked as one of the best places to live in Washington. It has grown rapidly over the years while still maintaining a quiet, family-friendly environment that makes it a welcoming hometown for residents.",
    "b": "My hometown is in Sammamish, WA. I have been living here for the past 15 years now. I came here when I was three years old. This place means a lot to me because I met many of my friends here. Our favorite memories usually involve lakes. We would always go to either Lake Sammamish or Pine Lake Park and go swimming or have a small picnic there. When we weren’t outdoors, we would go to different sushi places around the neighborhood. Additionally, I’ve always loved the nature in this area. The large amount of greenery makes it feel more peaceful and quiet, which is what I love the most about this place."
  },
  {
    "id": 19,
    "a": "I was born in Ballari, India, but I moved to the United States when I was only six months old, so I don’t have many memories from there. The first place my family settled was in Everett, Washington, and since then, I’ve lived in six different places, all within Washington State. Out of all of them, the most memorable for me was an apartment complex in Redmond. That’s where I spent a big part of my childhood, made close friends, and created some of my favorite memories. Even though I’ve moved around quite a bit, Redmond always feels like my hometown.",
    "b": "The story of my hometown. Well, that depends on what you call hometown. I was born in a small town in south India called Ballari. However, when I was just 6 months old I moves to the United States, Everett, Washington in specific. Since then, I’ve moved around 8 different times, all within Washington. So, my definition of hometown is all over the place. But if I had to pick one, I would talk about my 4 years I lived in a Redmond apartment. I lived there from my last year of pre-k to the end of 3rd grade. It’s from this period that I have the most recollection of moments and life in general. In the community, there was this big park and in the middle was two circles of patches of grass on either side of a big hut type thing in the middle. Summer was the best, me and my friends would ride our bikes down to that park and play everything, from football, hide and seek, soccer, basically any game possible kids could think of. Even racing our bikes around the circle. It was my first real experience of having a friend group and a sense of community in my life and in the United States."
  },
  {
    "id": 20,
    "a": "Akkar, Lebanon’s northernmost governorate, borders Syria to the north and east and the Mediterranean to the west, with Halba as its capital. The region features a diverse landscape of fertile coastal plains, mid-elevation plateaus, and forested mountains, and enjoys a Mediterranean climate with hot summers and mild, wet winters. Historically significant, Akkar has remnants from Roman, Greek, and Ottoman periods, including the 11th-century Gibelacar fortress. Its population is predominantly Sunni Muslim, with Christian and Alawite minorities, and about 80% live in rural areas engaged in agriculture, cultivating cereals, vegetables, olives, and tobacco. Despite being Lebanon’s poorest governorate with limited infrastructure, Akkar is rich in natural beauty, including forests like Qammou’a, offering potential for eco-tourism, though it faces ongoing economic and development challenges.",
    "b": "I’m originally from Lebanon. My hometown is in northern Lebanon in Aakkar. It is very different from going to the capital down south in Beirut. It is more mountain like and heavily invested in community. People are very close with each other and support each other greatly. My grandparents (Father’s side) live there and have people with similar family name “Salloum” also live there. When I got older and visited back in 2022 I was 15 and I could really see how the community is like compared to other places around the world. Surprisingly there is a lot of greenery and good agriculture around but the homes and businesses are in old places and many people who are poor and don’t have much money live in those areas."
  },
  {
    "id": 21,
    "a": "Redmond, Washington is a tech-forward city surrounded by the natural beauty of the Pacific Northwest. It’s home to Microsoft and Nintendo of America, blending innovation with scenic parks like Marymoor and trails along the Sammamish River. With a lively downtown and community events like Derby Days, Redmond offers a balanced mix of creativity, culture, and outdoor adventure.",
    "b": "My hometwon is Redmond. It’s got tons of trees, and a massive trail you can bike with friends on. It rains a lot, but the cloudy weather can be cozy too. There are also tons of parks to go to with friends. My favorite memory from it is walking with my familly around Christmas time when they put lights up all along the trails and parks."
  },
  {
    "id": 22,
    "a": "Bellevue, Washington, is a vibrant, fast-growing city located just east of Seattle between Lake Washington and Lake Sammamish. Known as “a city in a park,” it combines modern urban living with lush green spaces, nearly 100 parks, and scenic trails. Once a quiet farming town, it has evolved into a major tech and business hub, home to offices for companies like Microsoft, Amazon, and T-Mobile. Bellevue is also one of the most diverse cities in Washington, with over 40% of residents born outside the U.S. and a highly educated population. Its downtown offers upscale shopping, multicultural dining, and art attractions like the Bellevue Arts Museum. While it offers excellent schools and a high quality of life, the cost of living and rapid growth remain ongoing challenges.",
    "b": "My hometown is Bellevue, the same city that I grew up in and still reside. Bellevue feels clean and safe, but sometimes it is too quiet for me. Sometimes it feels a bit boring here, but I do enjoy the clean air."
  },
  {
    "id": 23,
    "a": "Woodinville is a small, scenic city just outside Seattle that’s perfect for college students who love nature, chill vibes, and good food. It’s famous for its wineries and breweries, but there’s also a ton of green space, bike trails, and cozy coffee shops to explore. Whether you're into hiking, hanging out with friends in cute downtown spots, or just want a peaceful place to study outside, Woodinville has a little bit of everything—plus it’s close enough to Seattle for weekend adventures.",
    "b": "Woodinville is an urban-suburban area with plenty of recreational activities to try, i.e. renovated parks, bike trails, frequent community events. During the spring and summer, Woodinville hosts hot air balloon rides in the daytime. Through the end of summer to mid-autumn, farmers' markets occur, selling fresh fruits and vegetables. The city of Woodinville was originally inhabited by a Coast Salish tribe, the Sammamish people. Ira and Susan Woodin settled and created a farming and logging community in 1871. Today, Woodinville is known for its many wineries and vineyards, as well as its gardens and nurseries. The four prominent districts are Downtown, Hollywood, Warehouse, and West Valley."
  },
  {
    "id": 24,
    "a": "Guangzhou, also known as Canton, is a major city in southern China and the capital of Guangdong Province. It is famous for its rich history, lively culture, and modern development as one of China’s largest trade and business centers. The city is well known for Cantonese cuisine, especially dim sum, seafood, and spicy dishes that attract visitors from all over the world. Guangzhou also has many scenic spots, such as the Canton Tower, Baiyun Mountain, and the Pearl River, where people can enjoy both the city lights and natural beauty. With its friendly people, delicious food, and balance of tradition and modern life, Guangzhou is a vibrant and welcoming city.",
    "b": "My hometown is Guang Zhou, China. It is a beautiful city and was known for its delicious spicy foods. People at my hometown are kind and friendly. In the mornings, elders would usually gather in the parks to exercise with their friends together to start their day in a healthy way."
  }
]
,
    []
  );

  // --- Randomize which side each author appears on ---
  const questions = useMemo(() => {
    return pairs.map((p) => {
      const aOnLeft = Math.random() < 0.5;
      return {
        id: p.id,
        left: { author: aOnLeft ? "A" : "B", text: aOnLeft ? p.a : p.b },
        right: { author: aOnLeft ? "B" : "A", text: aOnLeft ? p.b : p.a },
      };
    });
  }, [pairs]);

// --- STATE ---
const [currentIndex, setCurrentIndex] = useState(0);
const [responses, setResponses] = useState([]);
const [name, setName] = useState("");
const [isAnonymous, setIsAnonymous] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [nameError, setNameError] = useState(false); 
// **MISSING DEFINITIONS FIXED HERE**
const [theme, setTheme] = useState(getPreferredTheme); 

const current = questions[currentIndex];

// --- EFFECT TO HANDLE DARK MODE CLASS & LOCAL STORAGE ---
useEffect(() => {
    // FIX: Set the 'data-theme' attribute on the body to match the CSS selector
    document.body.setAttribute('data-theme', theme);

    // Store preference in localStorage
    localStorage.setItem('theme', theme);
}, [theme]);

// --- HANDLER TO TOGGLE THEME ---
const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
};


// --- HANDLE CHOICE ---
function choose(side) {
    // 1. INPUT VALIDATION CHECK
    const identifierProvided = isAnonymous || name.trim().length > 0;
    if (!identifierProvided) {
        // Stop the quiz and show an error if no identifier is set
        setNameError(true); 
        return;
    }
    
    // Clear error if submission is valid
    setNameError(false);

    const chosen = side === "left" ? current.left : current.right;
    const correct = chosen.author === "A";
    
    const entry = {
        questionId: current.id,
        chosenSide: side,
        chosenAuthor: chosen.author,
        correct,
        timestamp: new Date().toISOString(),
        elapsedMs: 0, // Placeholder
    };
    
    const newResponses = [...responses, entry];
    setResponses(newResponses);

    if (currentIndex + 1 < questions.length) {
        setCurrentIndex((i) => i + 1);
    } else {
        // End of quiz: Transition to the results screen
        setSubmitted(true);
    }
}

// --- Build CSV (same as before) ---
function downloadCSV() {
  if (!responses || responses.length === 0) return;

  const header = [
    "name",
    "anonymous",
    "questionId",
    "chosenSide",
    "chosenAuthor",
    "correct",
    "timestamp",
    "elapsedMs",
  ];

  const rows = responses.map((r) => [
    isAnonymous ? "Anonymous" : name || "",
    isAnonymous,
    r.questionId,
    r.chosenSide,
    r.chosenAuthor,
    r.correct,
    r.timestamp,
    r.elapsedMs,
  ]);

  const csvContent = [header, ...rows]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `ab_quiz_results_${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// --- RESULTS SCREEN ---
if (submitted) {
  const correctCount = responses.filter((r) => r.correct).length;
  const total = responses.length;
  // Determine display name for the results screen
  const displayName = isAnonymous ? "Anonymous" : name || "****";

  return (
    <div className="App">
      {/* THEME BUTTON is correct */}
      <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
      >
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
      </button>

      {/* FIX: Wrap the main results summary in a div with className="results" 
        to apply the correct h2 and p text colors defined in your CSS.
      */}
      <div className="results"> 
          <h2>Results Complete!</h2>
          <p>
            **{displayName}**, you scored **{correctCount}** out of **{total}** (
            **{Math.round((correctCount / total) * 100)}%**).
          </p>

          {/* Detailed Results Section */}
          <div className="detailed"> {/* This div already had the 'detailed' class from a previous fix */}
            <h3>Detailed Breakdown</h3>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              {responses.map((r, index) => (
                <li 
                  key={index} 
                  className={r.correct ? 'status-success' : 'status-fail'}
                  style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}
                >
                  **Q{r.questionId}**: 
                  <span style={{ fontWeight: 'bold', marginLeft: '8px' }}>
                    {r.correct ? '✅ CORRECT' : '❌ INCORRECT'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
      </div> {/* End of .results container */}
      
      <p>Download the results data to analyze your choices.</p>

      {/* --- Show Download Button --- */}
      <button className="btn" onClick={downloadCSV}>
        ⬇️ Download CSV Results
      </button>
    </div>
  );
}

// --- MAIN QUIZ SCREEN ---
return (
  <div className="App">
    {/* THEME BUTTON IS NOW DEFINED */}
    <button 
        className="theme-toggle" 
        onClick={toggleTheme}
        title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
    >
        {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
    
    <h1 className="app-title-text">Identify the AI Writing</h1>

    <div className="identity-box">
      <label>
        <input
          type="checkbox"
          checked={isAnonymous}
          onChange={(e) => {
            setIsAnonymous(e.target.checked);
            if (e.target.checked) setNameError(false);
          }}
        />
        Submit anonymously
      </label>

      {!isAnonymous && (
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            // Clear error when user starts typing
            if (e.target.value.trim().length > 0) setNameError(false);
          }}
        />
      )}
    </div>
    
    {/* Error message display */}
    {nameError && (
        <p style={{ color: 'red', fontWeight: 'bold' }}>
            Please enter a name or choose to submit anonymously to start.
        </p>
    )}

    <div className="question">
      <h3>
        Question {currentIndex + 1} of {questions.length}
      </h3>

      <div className="option-container">
        <div className="option" onClick={() => choose("left")}>
          {current.left.text}
        </div>

        <div className="option" onClick={() => choose("right")}>
          {current.right.text}
        </div>
      </div>
    </div>
  </div>
);
}