/*
**index customer-logo hover
 */

// $(".coustomer-logo").find(".am-u-md-2 a").each(function() {
//   $(this).hover(function() {
//     console.log(1)
//       $(this).find(".am-active").show();
//       $(this).find(".normal-logo").hide();
//   }, function() {
//     $(this).find(".am-active").hide();
//     $(this).find(".normal-logo").show();
//   });
// });
(function(){
  $(window).scroll(function(){
if($(window).scrollTop()>120){
$("#side-bar .gotop").fadeIn();
}
else{
$("#side-bar .gotop").fadeOut();
}
});
$("#side-bar .gotop").click(function(){
$('html,body').animate({'scrollTop':0},500);
});


  $('.weixin2').click(function(){ 
$('.theme-mask').show();
$('.theme-mask').height($(document).height());
$('.popover1').slideDown(200);
})
$('.close').click(function(){
$('.theme-mask').hide();
$('.popover1').slideUp(200);

})

  $('.customer-logo').find('.customer-box').each(function(){
    $(this).hover(function(){
        $(this).find('.am-active').show();
        $(this).find('.normal-logo').hide();
    },function(){
        $(this).find('.am-active').hide();
        $(this).find('.normal-logo').show();
    })
  });
})()
