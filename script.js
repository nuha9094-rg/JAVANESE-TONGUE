$(document).ready(function(){

    // Tambah keranjang
    $(".add-cart").click(function(){

        alert("Menu berhasil ditambahkan ke keranjang!");

    });


    // Smooth Scroll
    $(".nav-link").click(function(e){

        e.preventDefault();

        let tujuan=$(this).attr("href");

        $("html, body").animate({

            scrollTop:$(tujuan).offset().top-70

        },700);

    });


    $("#darkModeBtn").click(function(){

    $("body").toggleClass("dark-mode");

    if($("body").hasClass("dark-mode")){
        $(this).html("☀️");
    }else{
        $(this).html("🌙");
    }

});


    // Back To Top
    $(window).scroll(function(){

        if($(this).scrollTop()>300){

            $("#backToTop").fadeIn();

        }else{

            $("#backToTop").fadeOut();

        }

    });


    $("#backToTop").click(function(){

        $("html, body").animate({

            scrollTop:0

        },700);

    });

});