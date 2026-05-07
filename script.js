var tl = gsap.timeline({ scrollTrigger: { 
    trigger: ".two",
    start: "0% 80%",
    end: "80% 60%",
    scrub:true,
} });
tl.to("#can",{
    top:"145%",
    left:"77%",
    width:"30%",
    rotate:"-30deg",


},'can')

tl.to("#leaf1",{
    top:"135%",
    rotate:"0deg",
    left:"60%",
    width:"12%",
},'can')

tl.to("#blackbe1",{
    top:"114%",
    rotate:"100deg",
    left:"5%",
    width:"5%",
},'can')
tl.to("#blackbe2",{
    top:"125%",
    rotate:"100deg",
    left:"83%",
    width:"12%",
},'can')
tl.to("#blackbe3",{
    top:"163%",
    rotate:"60deg",
    left:"70%",
    width:"5%",
},'can')

var tl2 = gsap.timeline({ scrollTrigger: { 
    trigger: ".three",
    start: "30% 95%",
    end: "20% 50%",
    scrube:true,
}})
tl2.to("#can",{
    top:"235%",
    left:"53%",
    width:"30%",
    rotate:"0deg",
},'can')
