jQuery(document).ready(function ($) {


        $('.MainTab a').click(function(e){

            e.preventDefault(); // Evitar el comportamiento predeterminado del enlace

            // Obtener el ID de la sección a mostrar
            var targetId = $(this).attr('href');

            // Ocultar todas las secciones excepto la seleccionada con un efecto de deslizamiento hacia la izquierda
            $('.slideTab_section').not(targetId).slideUp('slow');

            // Animación de desplazamiento para la sección correspondiente
            $(targetId).slideDown('slow');

            // Quitar la clase active de todos los enlaces
            $('.MainTab a').removeClass('active');

            // Agregar la clase active solo al enlace seleccionado
            $(this).addClass('active');
        });


    $(".colorbox a").click(function () {
        let X = $(this).attr("href");

        $(".colorbox a").removeClass("active");
        $(this).addClass("active");

        $("#bgid").fadeIn(300);

        if (X == "CREATIVE") {
            $(".contentidbg h3").html("CREATIVE ARTS");
            $(".contentidbg p").html(
                "CS Creative Arts internships are collaborative positions that work with all Creative team members to produce various media assets for the Cornerstone. The Creative Team supports all campuses and ministries. Creative intern roles include ministry support, weekend experience, large holiday services, special events (i.e. worship nights, baptisms, women’s conference, etc). This role entails running errands, building furniture, picking up apparel, social media etc.  Above all, creative interns require a servant’s heart and the ability to take direction. The emphasis of the Design internship focuses on print, digital, environmental, and stage design creation. Interns will assist on photo shoots, video production, and procuring equipment and props."
            );
        } else if (X == "PRODUCTION") {
            $(".contentidbg h3").html("PRODUCTION");
            $(".contentidbg p").html(
                "CS Production internships are focused on supporting technical arts needed church wide. Interns will work under a central production staff in learning the many aspects of production in audio, video, and lighting. Interns will assist in weekly services, big projects, upgrades, installs of equipment and learn to troubleshoot gear. Interns may also be given a chance to oversee the technical execution of weekend services. This internship supports the technical and creative side of execution for all ministries. This includes, but is not limited to the Weekend Experience, youth, young adults, adults, retreats, worship nights, baptisms, and special events."
            );
        } else if (X == "WORSHIP") {
            $(".contentidbg h3").html("WORSHIP");
            $(".contentidbg p").html(
                "CS Worship internships are devoted to the training, equipping and development of worship leaders. Interns will learn how to facilitate worship environments in a variety of venues, ranging from Youth, Young Adults, and Weekend services. Interns will be expected to utilize technology to create connections for the congregation. Throughout the internship there will be many opportunities to serve the worship department for all events such as ministry events, worship nights, etc. Those who are selected for the internship will grow in skill, technicality, spiritually, songwriting, leading volunteer musicians, and serving the church."
            );
        } else if (X == "KIDS") {
            $(".contentidbg h3").html("KIDS");
            $(".contentidbg p").html(
                "CS Kids internships are multi-faceted and interns will engage in activities from preparing small groups, setting up rooms, building volunteer teams, to rehearsals and programming. Every weekend we have over 500 kids and hundreds of volunteers who show up to serve our kids so they can know and love Jesus. Thus, the internship is equally multi-faceted. Interns who choose to be a part of CS Kids will learn every aspect of this ministry and more. Our desire is to not only envelope our interns into the ministry, but to do all we can to grow them in their respective gifts and in leadership. So come be a part of one of the most life changing ministries in the church."
            );
        } else if (X == "YOUTH") {
            $(".contentidbg h3").html("YOUTH");
            $(".contentidbg p").html(
                "CS Youth internships focus on training, challenging, and equipping interns to minister to 5th Grade - College students. It is geared toward those who are passionate about helping students meet Jesus. Youth interns spend time developing relationships with students and volunteers, setting up for Sundays and Wednesday or Thursday nights, assisting in the planning and execution of all large youth events, as well as supporting the staff in any way possible."
            );
        } else if (X == "ADULTS") {
            $(".contentidbg h3").html("ADULTS");
            $(".contentidbg p").html(
                "CS Adult internships are devoted to the spiritual formation of the church. Adult Ministries is comprised of several grow venues- from small groups to small churches, Men's and Women's ministries, seminary level bible studies like The Mine, Young Adults and Singles ministries that are unique to Cornerstone. Adult interns will spend time planning and executing events, collaborating on content, and will engage in everything from organizing logistics to launching classes."
            );
        } else if (X == "CONNECTIONS") {
            $(".contentidbg h3").html("CONNECTIONS");
            $(".contentidbg p").html(
                "CS Connections internships have three parts: Serving our Campus, Serving our City, and Serving our World. Interns have the opportunity to work within our team to move people who would just come to a service, to being involved in our community.  Interns with help with welcoming people to church on the weekend, helping people take their next steps in our church, planning and executing events, recruiting and training volunteers, as well as mobilizing our volunteers to serve the city.  Depending on your respective gift and calling, you may engage with the teams that work with our global partners, helping in the logistics and leadership of our mission trips."
            );
        }

        $("html, body").animate(
            {
                scrollTop: $("#bgid").offset().top - 50,
            },
            1000
        );
        return false;
    });

    $(".switch_embed").click(function () {
        $(".switch_embed").removeClass("active");
        $(this).addClass("active");
        $(".vimeoPlayer").attr(
            "src",
            "https://www.youtube.com/embed/" +
                $(this).attr("href") +
                ";autoplay=1"
        );
        return false;
    });
    $("label :checkbox").click(function () {
        $("article").hide();
        $("label :checkbox:checked").each(function () {
            console.log($(this).val());
            $("." + $(this).val()).show();
        });
    });
    $(".open_formpopup").click(function () {
        $(".popupform").fadeIn(400);
        setTimeout(function () {
            $("html, body").animate(
                {
                    scrollTop: $("#popupform").offset().top - 50,
                },
                1000
            );
        }, 400);
        return false;
    });

    $(".close_popupform").click(function () {
        $(".popupform").fadeOut(400);
        return false;
    });

    $(".close_search").click(function () {
        $(".search_module").slideUp(400);
    });

    $(".close_popup").click(function () {
        $("#popup").fadeOut(300);
        return false;
    });

    $(".campus_selection").click(function () {
        $(".campus_selection").removeClass("active");
        $(this).addClass("active");
        var campus = "." + $(this).attr("href");
        $(".cmp").fadeOut(100);
        console.log(campus);
        setTimeout(function () {
            $(campus).fadeIn(200);
        }, 200);
        return false;
    });

    $(".open_search").click(function () {
        $(".search_module").slideDown(400);
        $("#sch").focus();
    });

    function saveSignature() {
        var canvas_img_data1 = jQuery("#sign-pad")[0].toDataURL("image/png");
        var img_data1 = canvas_img_data1.replace(
            /^data:image\/(png|jpg);base64,/,
            ""
        );
        jQuery("#signature").attr("value", img_data1);
    }

    function saveSignature2() {
        var canvas_img_data1 = jQuery("#sign-pad")[0].toDataURL("image/png");
        var img_data1 = canvas_img_data1.replace(
            /^data:image\/(png|jpg);base64,/,
            ""
        );
        jQuery("#signature").attr("value", img_data1);

        var canvas_img_data2 = jQuery("#sign-pad2")[0].toDataURL("image/png");
        var img_data2 = canvas_img_data2.replace(
            /^data:image\/(png|jpg);base64,/,
            ""
        );
        jQuery("#signature2").attr("value", img_data2);
    }

    $("form#signaturefirst").submit(function (e) {
        saveSignature2();
    });

    $("form#generalform").submit(function () {
        if (!$("#" + "sign-pad").length == 0) {
            saveSignature();
        }

        $(".sending_form_submit")
            .attr("value", "Sending...")
            .prop("disabled", true);
        $.ajax({
            type: "POST",
            url: $("form#generalform").attr("action"),
            data: $("form#generalform").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                if (data == "redirect") {
                    window.location.replace(
                        "https://pushpay.com/g/cornerstoneonline?src=hpp"
                    );
                    return false;
                }

                $(".contact-form-result").html(data);
                $("form#generalform").fadeOut(300);
                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $(".popupform form").submit(function () {
        $(".sending_form_submit")
            .attr("value", "Sending...")
            .prop("disabled", true);
        // $.ajax({
        //     type: "POST",
        //     url: $(".popupform form").attr('action'),
        //     data: $(".popupform form").serialize(), // Adjuntar los campos del formulario enviado.
        //     success: function(data) {
        //         $(".msgdone").html(data);
        //         $(".popupform form").fadeOut(300);
        //         setTimeout(function() {
        //             $(".msgdone").fadeIn(500);
        //         }, 320);
        //     }
        // });
    });

    //Open Section and Scroll
    $(".open_tab").click(function (e) {
        e.preventDefault();
        $(".tabs_h").fadeOut(300);
        openit = $(this).attr("href");
        setTimeout(function () {
            $(openit).fadeIn("300");
            $("html, body").animate(
                {
                    scrollTop: $(openit).offset().top,
                },
                1000
            );
        }, 320);
    });

    // Mailchimp code
    $("#mc-embedded-subscribe").click(function () {
        if (
            $("#mce-EMAIL").val().indexOf("@", 0) == -1 ||
            $("#mce-EMAIL").val().length === 0
        ) {
            $("#mce-EMAIL").css({ border: "1px solid red" });
            $("#mce-EMAIL").focus();
            return false;
        }
        $.ajax({
            type: "GET",
            url: "https://cornerstoneonline.us2.list-manage.com/subscribe/post-json?u=1c1130563adc4395352be7565&amp;id=81473a687e&c=?",
            data: $("#mc-embedded-subscribe-form").serialize(),
            cache: false,
            dataType: "jsonp",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.result == "error") {
                    $("#rresponse")
                        .html("Email is already subscribed")
                        .fadeIn(300);
                } else {
                    $("#rresponse").html(data.msg).fadeIn(300);
                }
                $("#mc-embedded-subscribe-form").fadeOut(100);
            },
        });
    });
    // End mailchimp code#
    $("ul.tab-the-campus li").click(function () {
        $("ul.tab-the-campus li").removeClass("active");
        $(this).addClass("active");
        $("#when").html($(this).data("when"));
        $("#where").html($(this).data("where"));
        if ($(this).data("when") == "Tuesday at 6:45 pm") {
            $("#spring_schedule").fadeIn(200);
        } else {
            $("#spring_schedule").fadeOut(200);
        }
        return false;
    });
    $(".openShare").click(function () {
        console.log(111);
        $(".windowShare").fadeIn("50");
        setTimeout(function () {
            $(".boxshare").fadeIn(1);
            $(".boxshare").css({ "margin-top": "10%" });
        }, 50);
        return false;
    });

    $(".boxshare .fa-close").click(function () {
        $(".boxshare").css({ "margin-top": "-60%" });
        setTimeout(function () {
            $(".windowShare").fadeOut("50");
            $(".boxshare").fadeOut(1);
            $(".boxshare").css({ "margin-top": "-100%" });
        }, 50);
        return false;
    });

    $(".copy").click(function () {
        $(".copy").html("COPIED");
        $("#sharelink").select();
        document.execCommand("copy");
    });

    $(".popup-vimeo").click(function () {
        $(".popupvideo").fadeIn(300);
        return false;
    });

    $(".popupvideo span").click(function () {
        $(".popupvideo").fadeOut(300);
        $("#popupvideo").reload();
        return false;
    });

    function moveBar(element) {
        $(".mover").css("opacity", 1);
        $(".tab-menu li").removeClass("active-tab");
        $(element).parent("li").addClass("active-tab");

        /*tab-data*/
        var hrefdata = $(element).attr("href");
        $(".tab-data .data-content").removeClass("active-data");
        $(".tab-data .data-content#" + hrefdata + "").addClass("active-data");
        $(".active-data")
            .prevAll(".data-content")
            .addClass("prev")
            .removeClass("next");
        $(".active-data")
            .nextAll(".data-content")
            .addClass("next")
            .removeClass("prev");

        /*Mover*/
        var leftval =
            jQuery(element).parent("li").offset().left -
            jQuery(element).parents("ul").offset().left;
        var ewidth = jQuery(element).width() + 20;
        jQuery(".mover").css("left", leftval);
        jQuery(".mover").css("width", ewidth);
    }

    $(".openNavigation, .closeNav").click(function () {
        if ($(".contentNav").hasClass("slide-out-blurred-top")) {
            $(".contentNav")
                .removeClass("slide-out-blurred-top")
                .addClass("slide-in-blurred-top");
        } else {
            $(".contentNav")
                .addClass("slide-out-blurred-top")
                .removeClass("slide-in-blurred-top");
        }
    });

    $(".tab-menu a").on("click", function (e) {
        e.preventDefault();
        moveBar(jQuery(this));
    });

    setTimeout(function () {
        jQuery(".tab-container").css({
            opacity: "1",
        });
    }, 300);
});

jQuery(function ($) {
    var baseurl = "//" + document.domain + "/";
    jQuery(".secondMenu>li>a").click(function () {
        jQuery(".secondMenu>li>a").removeClass("active");
        jQuery(this).addClass("active");
        var menu = jQuery(this).data("menu");

        var latestmessage = jQuery(this).data("latestmessage");
        var cs = jQuery(this).data("cs");
        var link = jQuery(this).attr("href");
        if (menu == "get-connected") {
            var li =
                '<li><a href="' +
                baseurl +
                'adults">Adults</a></li> <li><a href="' +
                baseurl +
                'kids">Kids</a></li> <li><a href="' +
                baseurl +
                'youth">Youth</a></li> <li><a href="' +
                baseurl +
                '/adults/groups/small-groups">Small Groups</a></li> <li><a href="' +
                baseurl +
                '/adults/groups/small-churches">Small Churches</a></li> <li><a href="' +
                baseurl +
                '/adults/groups/the-mine">The Mine</a></li> <li><a href="' +
                baseurl +
                'serve">Serve</a></li> <li><a href="' +
                baseurl +
                'care">Care</a></li>';
        } else if (menu == "aboutus") {
            var li =
                '<li><a href="' +
                baseurl +
                'iam-new#next">Times & Locations</a></li> <li><a href="' +
                baseurl +
                'about">Purpose & Beliefs</a></li> <li><a href="' +
                baseurl +
                'starting-point">Discover CS</a></li> <li><a href="' +
                baseurl +
                'about#team">Leadership Team</a></li>';
        } else if (menu == "next-steps") {
            var li =
                '<li><a href="' +
                baseurl +
                'next-steps">Your Next Steps</a></li><li><a href="' +
                baseurl +
                'salvation">Salvation</a></li><li><a href="' +
                baseurl +
                'baptism">Baptism</a></li><li><a href="' +
                baseurl +
                'attend-church">Attend Church</a></li><li><a href="' +
                baseurl +
                'starting-point">Starting Point</a></li>';
        } else if (menu == "media") {
            var li =
                '<li><a href="' +
                cs +
                '">Current series</a></li><li><a href="' +
                latestmessage +
                '">Latest Message</a></li><li><a href="' +
                baseurl +
                'archive">Series Archive</a></li>';
        } else if (menu == "give") {
            var li =
                '<li><a href="https://pushpay.com/g/cornerstoneonline?src=hpp" target="_blank">Give Now</a></li><li><a href="' +
                baseurl +
                'give">Giving at Cornerstone</a></li>';
        }
        jQuery("ul.loadMenu_bars").removeClass("active");
        setTimeout(function () {
            jQuery("ul.loadMenu_bars li").remove();
            jQuery("ul.loadMenu_bars").append(li);
            setTimeout(function () {
                jQuery("ul.loadMenu_bars").addClass("active");
            }, 500);
        }, 710);
    });

    $(function () {
        setTimeout(function () {
            $("body").css({
                opacity: "1",
            });
        }, 300);
    });

    if ($("div").hasClass("span3")) {
        $(".span3").slice(0, 6).addClass("showed");

        $(".loadMore").on("click", function (e) {
            e.preventDefault();
            $(".span3:hidden").slice(0, 6).fadeIn(300);
            if ($(".span3:hidden").length == 0) {
                $(".loadMore").fadeOut("slow");
            }
            $("html,body").animate(
                {
                    scrollTop: $(this).offset().top - 700,
                },
                1500
            );

            return false;
        });
    }

    // Women
    $(".OpenExtraContent").click(function () {
        var section = $(this).attr("href");
        $("#extra-content a.nboton").fadeOut(300);
        $("#extra-content .text-ip-center>a, #bible_studies_events").fadeOut(
            300
        );
        if (section == "bible-studies") {
            $("#extra-content h2").html("CS WOMEN");
            $("#bible_studies_events").fadeIn(300);
            $("#extra-content .text-ip-center>p").html(
                "CS Women’s Bible Studies are a place where you can come listen, learn, and grow in your walk with Jesus.  Our study offerings provide you a chance to grow in deeper knowledge and understanding of God’s Word no matter where you are in your spiritual journey."
            );
            // $("#extra-content a span.btn-txt").html('REGISTER')
            // $("#extra-content a").fadeIn(300).attr('href', 'mailto:info@cornerstoneaz.com')
        } else if (section == "propel") {
            $("#extra-content h2").html("PROPEL");
            $("#extra-content .text-ip-center>p").html(
                `Propel is a semester based, weekly gathering of women who come together and discuss relevant topics. No matter where you are in your life journey, we believe Propel will inspire, encourage, and lead you in your everyday life. God wants you to have an abundant, successful, and purpose-driven life.`
            );
            $("#extra-content a:not(.nboton) span.btn-txt").html(
                "get connected"
            );
            $("#extra-content a:not(.nboton)")
                .fadeIn(300)
                .attr("href", "https://my.cornerstoneaz.com/women");
            // $("#extra-content a.nboton")
            //     .fadeIn(300)
            //     .attr(
            //         "href",
            //         "https://my.cornerstoneaz.com/registration/2021Spring-Propel-Zoom"
            //     );
        } else if (section == "single-mom") {
            $("#extra-content h2").html("SINGLE MOMS <br>");

            $("#extra-content a:not(.nboton) span.btn-txt").html("REGISTER");
            $("#extra-content a:not(.nboton)")
                .fadeOut(1)
                .attr(
                    "href",
                    "https://my.cornerstoneaz.com/registration/singlemoms2021"
                )
                .attr("target", "_blank");
            $("#extra-content .text-ip-center>p").html(`
            We see you! We would love to chat with you and get to know you better. We offer support and
            resources to single moms in our community. Contact: <a
                href="mailto:Womens@CornerstoneAZ.com" class="orange">Womens@CornerstoneAZ.com</a>
            `);
        } else if (section == "mothers-of-preschoolers") {
            $("#extra-content h2").html("MOTHERS OF PRESCHOOLERS");
            $("#extra-content a:not(.nboton) span.btn-txt").html(
                "Register Here"
            );
            $("#extra-content a:not(.nboton)")
                .fadeIn(300)
                .attr("href", "https://my.cornerstoneaz.com/registration/mops")
                .attr("target", "_blank");
            $("#extra-content .text-ip-center>p").html(
                `Mothers of Preschoolers (MOPS) encourages and equips moms of young children to realize their potential as moms, women, and leaders. Come get to know other moms as we navigate this journey with young children together. Our mom tribe is waiting for you!
                <br><br>MOPS at Cornerstone meets in-person on the Chandler campus or in home groups. MOPS meetings are held two times per month from August-May.  Childcare is available for our in-person meetings on the Cornerstone Chandler campus. MOPS is open to any mom of young children, from pregnancy to elementary school.
                <br><br>For more information, please contact: <a class="orange" href="mailto:MOPS@cornerstoneAZ.com">MOPS@cornerstoneAZ.com</a>.
                `
            );
            $("#extra-content a.nboton span.btn-txt").html("Get Connected");
            $("#extra-content a.nboton")
                .fadeIn(300)
                .attr("href", "https://my.cornerstoneaz.com/women")
                .attr("target", "_blank");
            // $("#extra-content .text-ip-center>p").html("MOPS (Mothers of Preschoolers) encourages and equips moms of young children to realize their potential as mothers, women and leaders, in relationship with Jesus. <br><br> <b>Fee:</b> $79 per semester (<a href=https://rock.cornerstoneaz.com/page/207?returnurl=%252fregistration%252fMOPS20 target=_blank class='black ls0'>includes childcare</a>) <br><br> <b>Dates:</b> 2nd and 4th Monday’s from 9:15am -11:15am <br><br> <b>Location:</b> Cornerstone Church 1595 S Alma School Road, Chandler,")
        }

        $("#extra-content").fadeIn(300);
        setTimeout(function () {
            $("html, body").animate(
                {
                    scrollTop: $("#extra-content").offset().top,
                },
                1000
            );
        }, 300);
        return false;
    });

    // =========== SERIES VIDEO CODE =========================
    var FormatMonth = function (m) {
        const monthNames = [
            "JAN",
            "FEB",
            "MAR",
            "APR",
            "MAY",
            "JUN",
            "JUL",
            "Aug",
            "Sept",
            "Oct",
            "Nov",
            "Dec",
        ];
        const datev = new Date(m);

        var formattedDate = new Date(m);
        var d = formattedDate.getDate() + 1;
        var y = formattedDate.getFullYear();

        var fulldate = monthNames[datev.getMonth()] + " " + d + ", " + y;
        return fulldate;
    };

    var switch_video = function (id_video, url_serie) {
        $.ajax({
            type: "GET",
            url: "../archive/load/" + id_video,
            data: { id_video: id_video }, // Adjuntar los campos del formulario enviado.
            success: function (data) {
                var fulldate_formated = FormatMonth(data.date);

                console.log(data);
                //Switch between video players
                setTimeout(function () {
                    var vimeoCode = data.video
                        .replace(/[^\d.]/g, "")
                        .replace(".", "");
                    $(".vimeoPlayer").attr(
                        "src",
                        "https://player.vimeo.com/video/" + vimeoCode
                    );
                }, 320);

                $(".video_title").html(data.title);
                $(".video_week").html(data.week + " | " + fulldate_formated);
                $(".video_speaker").html("<b>Speaker:</b> " + data.speaker);

                //Switch MUSIC
                if (data.st1) {
                    $(".music li:nth-child(1)").fadeIn(100);
                } else {
                    $(".music li:nth-child(1)").fadeOut(100);
                }
                if (data.st2) {
                    $(".music li:nth-child(2)").fadeIn(100);
                } else {
                    $(".music li:nth-child(2)").fadeOut(100);
                }
                if (data.st3) {
                    $(".music li:nth-child(3)").fadeIn(100);
                } else {
                    $(".music li:nth-child(3)").fadeOut(100);
                }
                if (data.st4) {
                    $(".music li:nth-child(4)").fadeIn(100);
                } else {
                    $(".music li:nth-child(4)").fadeOut(100);
                }
                if (data.st5) {
                    $(".music li:nth-child(5)").fadeIn(100);
                } else {
                    $(".music li:nth-child(5)").fadeOut(100);
                }
                if (data.st6) {
                    $(".music li:nth-child(6)").fadeIn(100);
                } else {
                    $(".music li:nth-child(6)").fadeOut(100);
                }
                if (data.st7) {
                    $(".music li:nth-child(7)").fadeIn(100);
                } else {
                    $(".music li:nth-child(7)").fadeOut(100);
                }

                //Switch SOCIAL MEDIA
                $(
                    ".shareQuote #img1, .shareQuote #img2, .shareQuote #img3"
                ).attr("src", "");
                $("#socialmedia").fadeOut(300);
                setTimeout(function () {
                    data.img1
                        ? $(".shareQuote #img1")
                              .attr(
                                  "src",
                                  "http://" +
                                      document.domain +
                                      "/uploads/series/videos/" +
                                      data.img1
                              )
                              .fadeIn(300)
                        : $(".shareQuote #img1").fadeOut(300);
                    data.img2
                        ? $(".shareQuote #img2")
                              .attr(
                                  "src",
                                  "http://" +
                                      document.domain +
                                      "/uploads/series/videos/" +
                                      data.img2
                              )
                              .fadeIn(300)
                        : $(".shareQuote #img2").fadeOut(300);
                    data.img3
                        ? $(".shareQuote #img3")
                              .attr(
                                  "src",
                                  "http://" +
                                      document.domain +
                                      "/uploads/series/videos/" +
                                      data.img3
                              )
                              .fadeIn(300)
                        : $(".shareQuote #img3").fadeOut(300);
                }, 300);
                if (!data.img1 && !data.img2 && !data.img3) {
                    $(".list-video-tabs li:nth-child(1)").addClass("active");
                    $("#info").addClass("active").fadeIn(300);
                    $(".list-video-tabs li:nth-child(3)")
                        .fadeOut(300)
                        .removeClass("active");
                } else {
                    $(".list-video-tabs li:nth-child(3)").fadeIn(300);
                }

                // Switch SHARE VIDEO
                var URL =
                    "https://" +
                    document.domain +
                    "/archive/" +
                    url_serie +
                    "?to=" +
                    data.id +
                    "#bigplayer";
                $("#flink").attr("href", URL);
                $("#envelope").attr("href", "mailto:" + URL);
                $("#sharelink_").attr("value", URL);

                // Inner anchor
                $("html, body").animate(
                    {
                        scrollTop: $("#bigplayer").offset().top - 50,
                    },
                    1000
                );
            },
        });
    };

    $(".show_in_player>a").click(function () {
        var id_video = $(this).data("id_video");
        var url_serie = $(this).data("url_serie");

        //Send id video to search by ID & url serie to search serie BY URL
        switch_video(id_video, url_serie);
        return false;
    });

    $(".tabMenu li.tb").click(function () {
        var tab = "#" + $(this).data("content");
        if (tab != "#share") {
            $(".tabMenu li").removeClass("active");
            $(this).addClass("active");

            $(".tabsLd").fadeOut(300, function () {
                setTimeout(function () {
                    $(tab).fadeIn(300);
                }, 300);
            });
        }
        return false;
    });

    $(".openF").click(function () {
        $(".mailchimpF").addClass("active");
        $("#mailch").focus();
        return false;
    });

    $(".boxshare .fa-close").click(function () {
        $(".boxshare").css({ "margin-top": "-60%" });
        setTimeout(function () {
            $(".windowShare").fadeOut("50");
            $(".boxshare").fadeOut(1);
            $(".boxshare").css({ "margin-top": "-100%" });
        }, 50);
        return false;
    });

    $(".copy").click(function () {
        $(this).html("COPIED");
        return false;
    });
    // SERIES VIDEO CODE END

    $("#cform.contactform").submit(function () {
        if ($("#name").val().length === 0) {
            $("#name").css({ border: "1px solid red" });
            $("#name").focus();
            return false;
        }
        if (
            $("#email").val().indexOf("@", 0) == -1 ||
            $("#email").val().length === 0
        ) {
            $("#email").css({ border: "1px solid red" });
            $("#email").focus();
            return false;
        }

        $(".clicktosendMSG_")
            .attr("value", "Sending...")
            .prop("disabled", true);
        $.ajax({
            type: "POST",
            url: $("#cform").attr("action"),
            data: $("#cform").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result").html(data); // Mostrar la respuestas del script PHP.
                console.log(data);
                $("#cform").fadeOut(300);
                $(".hhide").fadeOut(300);

                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                    setTimeout(function () {
                        $("html, body").animate(
                            {
                                scrollTop: $("#content").offset().top,
                            },
                            1000
                        );
                    }, 550);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#cform3.contactform").submit(function () {
        if ($("#FirstName").val().length === 0) {
            $("#FirstName").css({ border: "1px solid red" });
            $("#FirstName").focus();
            return false;
        }
        if ($("#LastName").val().length === 0) {
            $("#LastName").css({ border: "1px solid red" });
            $("#LastName").focus();
            return false;
        }
        if (
            $("#Email").val().indexOf("@", 0) == -1 ||
            $("#Email").val().length === 0
        ) {
            $("#Email").css({ border: "1px solid red" });
            $("#Email").focus();
            return false;
        }

        $(".clicktosendMSG_")
            .attr("value", "Sending...")
            .prop("disabled", true);
        $.ajax({
            type: "GET",
            url: $("#cform3").attr("action"),
            data: $("#cform3").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result").html(
                    "<p>You have been added to our list and will receive an email when new content is available.</p>"
                ); // Mostrar la respuestas del script PHP.

                $("#cform3").fadeOut(300);
                $(".hhide").fadeOut(300);

                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                    setTimeout(function () {
                        $("html, body").animate(
                            {
                                scrollTop: $("#sectionForm").offset().top,
                            },
                            1000
                        );
                    }, 550);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#contactformrock.contactform").submit(function (ev) {
        ev.preventDefault();
        var r = 0;
        $(".validate").each(function (index) {
            if ($(this).val().length === 0) {
                $(this).css({ "border-bottom": "1px solid red" });

                r = 1;

                setTimeout(function () {
                    $(this).css({ "border-bottom": "1px solid #d5d6de" });
                }, 500);
            }
        });

        if (grecaptcha.getResponse() == "") {
            alert("Please make sure you check the security CAPTCHA box.");
            return false;
        }

        if (r == 1) {
            return false;
        }

        setTimeout(function () {
            $(".clicktosendMSG_")
                .attr("value", "Sending...")
                .prop("disabled", true);

            $.ajax({
                type: "POST",
                url: $("#contactformrock").attr("action"),
                data: $("#contactformrock").serialize(), // Adjuntar los campos del formulario enviado.
                success: function (data) {
                    $(".contact-form-result").html(
                        `<h2 class="wht">Thank you for your message!</h2>
                        <p>Someone from our team will respond to you as quickly as possible.</p>`
                    ); // Mostrar la respuestas del script PHP.

                    $("#contactformrock").fadeOut(300);
                    $(".hhide").fadeOut(300);

                    setTimeout(function () {
                        $(".contact-form-result").fadeIn(500);
                        setTimeout(function () {
                            $("html, body").animate(
                                {
                                    scrollTop: $(
                                        ".contact-form-result"
                                    ).offset().top,
                                },
                                1000
                            );
                        }, 550);
                    }, 320);
                },
            });
        }, 3000);
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#cform2.contactform").submit(function () {
        if ($("#name").val().length === 0) {
            $("#name").css({ border: "1px solid red" });
            $("#name").focus();
            return false;
        }

        $(".clicktosendMSG_")
            .attr("value", "Sending...")
            .prop("disabled", true);
        $.ajax({
            type: "GET",
            url: $("#cform2").attr("action"),
            data: $("#cform2").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result").html(data); // Mostrar la respuestas del script PHP.
                console.log(data);
                $("#cform2").fadeOut(300);
                $(".hhide").fadeOut(300);

                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                    setTimeout(function () {
                        $("html, body").animate(
                            {
                                scrollTop: $("#content").offset().top,
                            },
                            1000
                        );
                    }, 550);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#cform #enviar, .clicktosendMSG").click(function () {
        if ($("#name").val().length === 0) {
            $("#name").css({ border: "1px solid red" });
            $("#name").focus();
            return false;
        }
        if (
            $("#email").val().indexOf("@", 0) == -1 ||
            $("#email").val().length === 0
        ) {
            $("#email").css({ border: "1px solid red" });
            $("#email").focus();
            return false;
        }

        $(".clicktosendMSG").html("Sending...").prop("disabled", true);
        $.ajax({
            type: "GET",
            url: $("#cform").attr("action"),
            data: $("#cform").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result").html(data); // Mostrar la respuestas del script PHP.
                console.log(data);
                $("#cform").fadeOut(300);
                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#cform .click_to_send").click(function () {
        // if (grecaptcha.getResponse() == ''){
        //       alert("Please make sure you check the security CAPTCHA box.")
        //       return false;
        //   }

        $(".click_to_send").html("Sending...").prop("disabled", true);
        $.ajax({
            type: "POST",
            url: $("#cform").attr("action"),
            data: $("#cform").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result").html(data); // Mostrar la respuestas del script PHP.
                console.log(data);
                $("#cform").fadeOut(300);
                setTimeout(function () {
                    $(".contact-form-result").fadeIn(500);
                    setTimeout(function () {
                        $("html, body").animate(
                            {
                                scrollTop: $("#MA").offset().top,
                            },
                            1000
                        );
                    }, 550);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $("#cform2 .click_to_send2").click(function () {
        // if (grecaptcha.getResponse() == ''){
        //       alert("Please make sure you check the security CAPTCHA box.")
        //       return false;
        //   }
        console.log(1111);
        $(".click_to_send2").html("Sending...").prop("disabled", true);
        $.ajax({
            type: "POST",
            url: $("#cform2").attr("action"),
            data: $("#cform2").serialize(), // Adjuntar los campos del formulario enviado.
            success: function (data) {
                $(".contact-form-result2").html(data); // Mostrar la respuestas del script PHP.
                console.log(data);
                $("#cform2").fadeOut(300);
                setTimeout(function () {
                    $(".contact-form-result2").fadeIn(500);
                    setTimeout(function () {
                        $("html, body").animate(
                            {
                                scrollTop: $("#MENTEE").offset().top,
                            },
                            1000
                        );
                    }, 750);
                }, 320);
            },
        });
        return false; // Evitar ejecutar el submit del formulario.
    });

    $(".num").keydown(function (event) {
        if (event.shiftKey) {
            event.preventDefault();
        }
        if (
            event.keyCode == 46 ||
            event.keyCode == 8 ||
            event.keyCode == 13 ||
            event.keyCode == 9 ||
            event.keyCode == 190 ||
            event.keyCode == 91 ||
            event.keyCode == 82
        ) {
        } else {
            if (event.keyCode < 95) {
                if (event.keyCode < 48 || event.keyCode > 57) {
                    event.preventDefault();
                }
            } else {
                if (event.keyCode < 96 || event.keyCode > 105) {
                    event.preventDefault();
                }
            }
        }
    });

    var baseurl = "//" + document.domain + "/";

    $(".openF").click(function () {
        $(".mailchimpF").addClass("active");
        $("#mailch").focus();
        return false;
    });

    //Open Section and Scroll
    $(".openSection").click(function (e) {
        e.preventDefault();
        openit = $(this).attr("href");
        setTimeout(function () {
            $(openit).fadeIn("300");
            $("html, body").animate(
                {
                    scrollTop: $(openit).offset().top - 50,
                },
                1000
            );
        }, 320);
    });

    jQuery(".openSectionCl, .openSectionCl_menu").click(function () {
        var band = "";
        band = $(this).data("h3");
        var band2 = jQuery(this).find("h3").html();
        console.log(band2);
        jQuery(".pastoral_conselors").fadeOut(300);
        if (
            band == "PROFESSIONAL<br>COUNSELORS" ||
            band2 == "PROFESSIONAL<br>COUNSELORS"
        ) {
            var title = "PROFESSIONAL COUNSELORS";
            var blurb =
                "It is our desire to provide excellent Christian Counseling to those whose needs require professional involvement. We can recommend strong Christian counselors and psychologists who we know and trust. They can address areas of need such as:";
            jQuery(".pastoral_conselors").fadeIn(300);
        } else if (
            band == "PASTORAL<br>COUNSELORS" ||
            band2 == "PASTORAL<br>COUNSELORS"
        ) {
            var title = "PASTORAL COUNSELORS";
            var blurb =
                "We offer personal counseling with our Pastoral Team and counseling staff. We are available to share a Biblical perspective of the life issues we face. God’s Word gives incredible insight into how to live this life with peace, purpose and direction. Many times people simply need to get a better Biblical understanding of their situation and perhaps what God is trying to accomplish in their lives. <br><br> Appointments with our Pastoral Team can be made by <a href='contact?topic=counseling' class='ls0'>Completing this form</a>";
        } else if (
            band == "LAY<br>COUNSELORS" ||
            band2 == "LAY<br>COUNSELORS"
        ) {
            var title = "LAY COUNSELORS";
            var blurb =
                "We offer trained volunteer “lay counselors” who can meet with you for a number of weeks to discuss areas such as personal, spiritual, and relationship issues, as well as marriage, family and forgiveness. <br>We offer both individual lay counseling and couple lay counseling. <br><br> For information or to set an appointment for individual lay counseling, call Ann Nigra at 480.839.0324. <br>For couple lay counseling, please <a href='contact?topic=care' class='ls0'>Click for more information</a>";
        } else if (
            band == "PRE-MARITAL<br>COUNSELING" ||
            band2 == "PRE-MARITAL<br>COUNSELING"
        ) {
            var title = "PRE-MARITAL COUNSELING";
            var blurb =
                "Pre-marital counseling is offered on an individual basis. Prospective couples are linked with a strong, Christ-centered couple who will lead them through a marriage study guide. Couples develop their communication skills and a clear perspective of marriage in a variety of areas. <br><br> To begin the pre-marital counseling process, please <a href='https://my.cornerstoneaz.com/marriage' class='ls0'>Click for more information</a>";
        } else if (
            band == "VOLUNTEER <br>COUNSELORS" ||
            band2 == "VOLUNTEER <br>COUNSELORS"
        ) {
            var title = "VOLUNTEER COUNSELORS";
            var blurb =
                "Trained volunteer counselors who offer direction and support through Biblical values. <br><br> To connect with a volunteer counselor, <a href='https://cornerstoneaz.com/contact?topic=counseling' class='ls0 '>Click for more information</a>";
        }

        jQuery("#title").html(title);
        jQuery("#blurb").html(blurb);
        jQuery("#sectionInfo").fadeIn(300);
        setTimeout(function () {
            jQuery("html, body").animate(
                {
                    scrollTop: jQuery("#sectionInfo").offset().top - 150,
                },
                1000
            );
        }, 310);
        return false;
    });



    // Adulsts/Finance Open in new section
    jQuery(".load_data_on_click").click(function (e) {
        e.preventDefault();
        var title = jQuery(this).find("h3 b").html();
        var blurb = "";
        if (title == "Estate Planning Seminar") {
            blurb += "<b>Design your legacy!</b>";
            blurb += "<br />";
            blurb += "<br />";
            blurb +=
                "When life gets busy, we all forget that tomorrow is not a promise, and today is a gift. Here at Cornerstone, we want to help you slow down and offer a stress-free way to prepare for the future. We have partnered with Financial Planning Ministry to help you through the process of creating a will or trust at no out of pocket cost to you. This informative seminar will cover topics such as probate, guardianship, planning and stewardship. Save your seat today! ";
            blurb += "<br />";
            blurb += "<br />";
            blurb +=
                "<a href='https://cornerstoneaz.com/locations/chandler/events/estate-planning-seminar' target='_blank' class='btn btn-solid text-uppercase  btn-bordered border-thin font-size-16 font-weight-bold ltr-sp-05 px-2 bg-hover-white text-hover-black mb-2 lqd-unit-animation-done'><span>Register</span></a>";
            blurb += "<br />";
            blurb += "<br />";
        } else if (title == "Rock Solid Finances") {
            blurb +=
                "This class will provide sound financial strategies based on the truth of God’s Word. Topics include budgeting, debt management and managing money God’s way by applying Biblical principles. If you want to get your finances under control, register for an upcoming two-week class.";
            blurb += "<br />";
            blurb += "<br />";
            blurb +=
                "<a href='https://cornerstoneaz.com/locations/chandler/events/rock-solid-finances' target='_blank' class='btn btn-solid text-uppercase  btn-bordered border-thin font-size-16 font-weight-bold ltr-sp-05 px-2 bg-hover-white text-hover-black mb-2 lqd-unit-animation-done'><span>Register</span></a>";
        }
        jQuery("#moreData").fadeIn(300);

        setTimeout(function () {
            jQuery("html, body").animate(
                {
                    scrollTop: jQuery("#moreData").offset().top - 50,
                },
                1000
            );
        }, 310);
        jQuery(".title_finance").html(title);
        jQuery(".blurb_finance").html(blurb);
    });
    // Map for locations
    jQuery(".thb_location").click(function () {
        var css = jQuery(this).data("class");
        jQuery(".morelocation").removeClass("active");
        jQuery("a." + css).addClass("active");
        jQuery(".slick-slide").css({ overflow: "initial" });
    });
    jQuery.fn.hasId = function (id) {
        return this.attr("id") == id;
    };

    if (jQuery("div").hasId("map_canvas")) {
        initialize("map_canvas");
    }
    if (jQuery("div").hasClass("map_canvas")) {
        initialize("map_canvas");
    }

    jQuery(".slick-slide:not(.nolink) img").click(function () {
        console.log(jQuery(this).data("campus"));
        if (jQuery(this).data("campus") == "chandler") {
            jQuery("#map_canvas").attr("data-lat", "33.283185");
            jQuery("#map_canvas").attr("data-lon", "-111.857177");
            jQuery("#map_canvas").attr("data-loc", "33.283185");
        } else if (jQuery(this).data("campus") == "santan") {
            jQuery("#map_canvas").attr("data-lat", "33.1855968");
            jQuery("#map_canvas").attr("data-lon", "-111.5804957");
            jQuery("#map_canvas").attr("data-loc", "33.1855968");
        } else if (jQuery(this).data("campus") == "scottsdale") {
            jQuery("#map_canvas").attr("data-lat", "33.4697395");
            jQuery("#map_canvas").attr("data-lon", "-111.9247683");
            jQuery("#map_canvas").attr("data-loc", "33.4697395");
        }
        jQuery("#map_canvas").fadeIn("200");
        setTimeout(function () {
            initialize("map_canvas");
            jQuery("html, body").animate(
                {
                    scrollTop: jQuery("#map_canvas").offset().top - 50,
                },
                1000
            );
        }, 300);
    });

    // End map

    jQuery(".inner-link").click(function (e) {
        e.preventDefault();
        jQuery("html, body").animate(
            {
                scrollTop: jQuery(jQuery(this).attr("href")).offset().top - 50,
            },
            1000
        );
        return false;
    });

    // Script for laterals
    var header = jQuery("#next");
    var range = 200;

    jQuery(window).on("scroll", function () {
        var cont_ = 0;
        jQuery(window).scroll(function () {
            var position = jQuery(this).scrollTop();

            if (position > 250) {
                jQuery(".scroll-down").css({
                    opacity: "0",
                });
            } else {
                jQuery(".scroll-down").css({
                    opacity: "1",
                });
            }
            jQuery(".StartOn").each(function () {
                var target = jQuery(this).offset().top;

                if (position >= target - 700 && cont_ < 1000) {
                    cont_ = 1000;
                    jQuery(".bgOrange").addClass("active");
                }
            });
        });
    });
});
