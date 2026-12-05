window.DATA={
 seededVotes:{family:{L1:[{by:'Mom',reason:'Good value for the family.'},{by:'Dad',reason:'Light enough for travel.'}]},office:{L1:[{by:'Alex',reason:''}]}},
 preferenceDefaults:{budget:100000,needs:'Lightweight, 16 GB RAM'},
 preferenceUpdate:{by:'Dad',text:'Actually, keep it under 85k.',budget:85000},
 assistantSuggestion:{products:['L2','L4','L5','L6'],lightweightUnderKg:1.5},
 chatDrafts:['Our budget is under ₹1 lakh.','Let’s find something light for travel.'],
 chatReplies:[{by:'Mom',text:"Looks nice! What's our budget?"},{by:'Dad',text:'Under 1 lakh, and it should be light, I travel a lot.'},{by:'Mom',text:'At least 16 GB RAM please.'}],
 products:[
  {id:'L5',image:'product-images/L5.png',name:'Acer Swift Go 14',retailName:'Acer Swift Go 14',price:79990,brand:'Acer',rating:'4.2',reviews:'210',weight:'1.25 kg',display:'14-inch',processor:'Intel Core i5',memory:'16 GB',storage:'512 GB'},
  {id:'L6',image:'product-images/L6.jpg',name:'ASUS Zenbook 14',retailName:'ASUS Zenbook 14',price:82990,brand:'ASUS',rating:'4.3',reviews:'185',weight:'1.39 kg',display:'14-inch',processor:'AMD Ryzen 5',memory:'16 GB',storage:'512 GB'},
  {id:'L2',image:'product-images/L2.png',name:'Lenovo IdeaPad Slim 5',retailName:'Lenovo IdeaPad Slim 5',price:74990,brand:'Lenovo',rating:'4.1',reviews:'532',weight:'1.7 kg',display:'14-inch',processor:'Intel i5 13th Gen',memory:'16 GB',storage:'512 GB'},
  {id:'L4',image:'product-images/L4.jpg',name:'Dell Inspiron 14',retailName:'Dell Inspiron 14',price:84990,brand:'Dell',rating:'4.3',reviews:'1284',weight:'1.35 kg',display:'14-inch',processor:'Intel Core Ultra 5',memory:'16 GB',storage:'512 GB'},
  {id:'L1',image:'product-images/L1.jpg',name:'HP OmniBook 5 OLED',retailName:'HP OmniBook 5 OLED',price:79990,brand:'HP',rating:'4.2',reviews:'162',weight:'1.29 kg',display:'14-inch OLED',processor:'Snapdragon X',memory:'16 GB',storage:'512 GB'},
  {id:'D',image:'product-images/D.jpg',name:'ASUS Vivobook 15',retailName:'ASUS Vivobook 15',price:84990,brand:'ASUS',rating:'4.0',reviews:'423',weight:'1.5 kg',display:'14-inch FHD',processor:'Intel Core i5',memory:'16 GB',storage:'512 GB SSD'}],
 groups:[
  {id:'family',name:'Family Laptop',icon:'FL',description:'Comparing laptops for our family.',preview:'Discussing our laptop preferences',members:['You','Mom','Dad'],products:['L1'],messages:[{by:'You',productId:'L1'}]},
  {id:'office',name:'Home Office Setup',icon:'♧',description:'Products for our home office.',preview:'Alex: HP OmniBook 5 OLED shared for review',members:['You','Alex'],products:['L1'],messages:[{by:'Alex',text:'HP OmniBook 5 OLED shared for review.'}]}]
};
