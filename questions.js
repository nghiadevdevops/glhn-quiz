// Bộ câu hỏi Giáo lý Hôn nhân (GLHN) — chép từ tờ "CÂU HỎI GLHN" kèm đáp án viết tay.
// n     : số câu trên tờ giấy
// q     : câu hỏi
// a     : đáp án đúng
// w     : các phương án sai (nhiễu) — app sẽ xáo thứ tự cùng đáp án đúng
// star  : câu có dấu **** (quan trọng)
// essay : câu được ghi chú "Tự luận"
// ref   : true = tờ giấy KHÔNG ghi đáp án (chỉ ghi số tham chiếu hoặc để trống),
//         đáp án là bản tham khảo theo giáo huấn Hội Thánh — nên đối chiếu lại với sách/cha giảng
// note  : giải thích hiện ra sau khi trả lời
window.QUESTIONS = [
  {
    n: 1, star: true,
    q: "Đặc tính hôn nhân Công giáo là gì?",
    a: "Một vợ một chồng và bất khả phân ly (không được ly dị)",
    w: [
      "Một vợ một chồng, nhưng được ly dị khi không còn hợp nhau",
      "Tự do, hai bên có thể chấm dứt khi cùng đồng ý",
      "Chỉ cần đăng ký kết hôn theo luật dân sự là đủ",
    ],
    note: "Ghi chú tay: 1 vợ 1 chồng – không ly dị.",
  },
  {
    n: 2, star: true,
    q: "Mục đích hôn nhân Công giáo là gì?",
    a: "Yêu thương nhau trọn đời, sinh sản và giáo dục con cái",
    w: [
      "Chỉ để sinh con nối dõi tông đường",
      "Để ổn định kinh tế và được xã hội công nhận",
      "Để hai gia đình được môn đăng hộ đối",
    ],
    note: "Ghi chú tay: trọn đời yêu thương – sinh sản – giáo dục con cái (x. Giáo luật điều 1055 §1).",
  },
  {
    n: 3, star: true,
    q: "Bí tích hôn nhân do ai thiết lập?",
    a: "Thiên Chúa",
    w: ["Đức Giáo hoàng", "Công đồng Vaticanô II", "Các Thánh Tông đồ"],
  },
  {
    n: 4,
    q: "Theo luật thì có bao nhiêu ngăn trở (tiêu hôn)?",
    a: "12",
    w: ["8", "10", "15"],
    note: "Giáo luật điều 1083–1094 liệt kê 12 ngăn trở tiêu hôn.",
  },
  {
    n: 5,
    q: "Có mấy điều kiện để cử hành bí tích hôn phối?",
    a: "4",
    w: ["2", "3", "5"],
    note: "Theo đáp án viết tay trên tờ giấy: 4.",
  },
  {
    n: 6,
    q: "Có mấy định luật tâm lý trong đời sống vợ chồng?",
    a: "5",
    w: ["3", "4", "7"],
  },
  {
    n: 7,
    q: "Ai là người cử hành bí tích hôn phối?",
    a: "Chính hai vợ chồng (đôi bạn)",
    w: ["Linh mục chủ sự", "Cha mẹ hai bên", "Hai người làm chứng"],
    note: "Ghi chú tay: 2 vợ chồng – đôi bạn. Linh mục/phó tế chỉ là người chứng hôn.",
  },
  {
    n: 8,
    q: "Ai là người được phép chứng hôn?",
    a: "Giám mục, linh mục, phó tế",
    w: [
      "Chỉ có Đức Giám mục",
      "Cha mẹ hai bên",
      "Ông trùm hoặc ban hành giáo giáo xứ",
    ],
  },
  {
    n: 9,
    q: "Tại sao kinh nguyện trong đời sống hôn nhân lại cần thiết?",
    a: "Giúp vợ chồng sống tốt đẹp đời sống hôn nhân, nhờ đó biết giáo dục con cái",
    w: [
      "Vì đó là thủ tục bắt buộc để được làm phép cưới",
      "Để được mọi người trong giáo xứ khen ngợi",
      "Không thật cần thiết, chỉ cần yêu nhau là đủ",
    ],
  },
  {
    n: 10,
    q: "Sự khiết tịnh trong đời sống hôn nhân là gì?",
    a: "Biết làm chủ giới tính, nhờ đó vợ chồng ăn ở với nhau một cách khiết tịnh",
    w: [
      "Vợ chồng phải kiêng hoàn toàn đời sống vợ chồng",
      "Chỉ cần giữ khiết tịnh trước khi cưới, sau khi cưới thì không cần",
      "Vợ chồng sống riêng, mỗi người một phòng",
    ],
  },
  {
    n: 11, star: true,
    q: "Đôi bạn quan hệ tình dục trước hôn nhân, khi chưa phải vợ chồng, thì phạm tội gì?",
    a: "Tội tà dâm – là tội trọng, không được hiệp thông (lãnh nhận) các bí tích",
    w: [
      "Chỉ là tội nhẹ, xưng tội sau khi cưới là được",
      "Không có tội vì hai người đã đính hôn",
      "Tội ngoại tình, nhưng vẫn được rước lễ bình thường",
    ],
    note: "Ghi chú tay: tội này thuộc tội tà dâm ⇒ là một tội trọng và chúng ta không được hiệp thông các bí tích.",
  },
  {
    n: 12, star: true,
    q: "Đặt dụng cụ tử cung, hay gọi là vòng tránh thai, còn được gọi là gì?",
    a: "Phá thai sớm",
    w: [
      "Biện pháp điều hòa sinh sản tự nhiên",
      "Biện pháp ngừa thai được Giáo hội cho phép",
      "Một cách chữa bệnh phụ khoa",
    ],
  },
  {
    n: 13, star: true,
    q: "Vì lý do kinh tế hoặc nhà đông con, vậy tránh thai nhân tạo có tội hay không?",
    a: "Có – tội trọng, đồng lõa giết người",
    w: [
      "Không có tội vì có lý do chính đáng",
      "Chỉ là tội nhẹ",
      "Không có tội nếu hai vợ chồng cùng đồng ý",
    ],
  },
  {
    n: 14, star: true,
    q: "Một người ép người khác, hoặc giới thiệu người đó đi phá thai, vậy có tội hay không?",
    a: "Có tội (đồng lõa với tội phá thai)",
    w: [
      "Không có tội vì mình không trực tiếp phá thai",
      "Chỉ người đi phá thai mới có tội",
      "Không có tội nếu chỉ giới thiệu chỗ làm",
    ],
  },
  {
    n: 15,
    q: "Một người bị ràng buộc bởi hôn nhân trước thì có được xin phép chuẩn hay phép tha hay không?",
    a: "Không được",
    w: [
      "Được, nếu xin phép chuẩn với Đức Giám mục",
      "Được, nếu đã ly dị ngoài đời",
      "Được, nếu hai gia đình đồng ý",
    ],
    note: "Ngăn trở dây hôn phối (Giáo luật điều 1085): Hội Thánh không chuẩn được khi hôn nhân trước vẫn còn.",
  },
  {
    n: 16,
    q: "Cha mẹ đã cộng tác với Thiên Chúa sinh thành và dưỡng dục ta nên người, đồng thời điều răn Chúa có dạy ta điều gì?",
    a: "Phải hiếu thảo với cha mẹ (điều răn thứ 4)",
    w: [
      "Thờ phượng một Đức Chúa Trời (điều răn thứ 1)",
      "Giữ ngày Chúa nhật (điều răn thứ 3)",
      "Chớ giết người (điều răn thứ 5)",
    ],
  },
  {
    n: 17,
    q: "Cha mẹ phải giáo dục con cái những gì?",
    a: "Giáo dục về đức tin và nhân bản",
    w: [
      "Chỉ cần lo cho con học giỏi, đỗ đạt",
      "Chỉ lo cơm ăn áo mặc đầy đủ",
      "Giao hết cho nhà trường và giáo xứ",
    ],
  },
  {
    n: 18,
    q: "Đôi bạn có họ máu theo hàng dọc 4 cấp, vậy có được xin phép chuẩn hay phép tha hay không?",
    a: "Không – họ máu hàng dọc (trực hệ) vô hiệu ở mọi cấp",
    w: [
      "Được, vì đã quá 3 cấp",
      "Được, nếu xin phép chuẩn với Đức Giám mục",
      "Chỉ cấm đến cấp 2, cấp 4 thì được",
    ],
    note: "Giáo luật điều 1091 §1 và 1078 §3: họ máu hàng dọc vô hiệu ở mọi cấp và không bao giờ được chuẩn.",
  },
  {
    n: 19,
    q: "Ông nội của cô gái và bố của chàng trai là anh em ruột, vậy cô gái và chàng trai có tiến tới hôn nhân được hay không?",
    a: "Được – họ máu hàng ngang cấp 5, không còn ngăn trở",
    w: [
      "Không được – họ máu hàng ngang cấp 3",
      "Chỉ được khi xin phép chuẩn ngăn trở cấp 4",
      "Không bao giờ được vì có chung ông tổ",
    ],
    note: "Cách tính hàng ngang: đếm số người ở hai nhánh, không tính tổ chung. Cô gái → bố → ông nội → cụ (tổ chung) = 3; chàng trai → bố → tổ chung = 2 ⇒ cấp 5. Ghi chú tay: ≥ 5 được, ≤ 3 không. Giáo luật điều 1091 §2 chỉ ngăn trở hàng ngang đến hết cấp 4.",
  },
  {
    n: 20,
    q: "Tại sao gia đình Kitô hữu được gọi là Hội Thánh tại gia?",
    a: "Vì được tham dự vào sự sống và sứ mạng của Hội Thánh",
    w: [
      "Vì nhà nào cũng có bàn thờ Chúa",
      "Vì cả nhà đều đã lãnh bí tích Rửa tội",
      "Vì gia đình có thể thay thế nhà thờ giáo xứ",
    ],
  },
  {
    n: 21,
    q: "Những yếu tố để quyết định đúng đắn về điều hòa sinh sản là gì?",
    a: "Lương tâm ngay thẳng, tinh thần trách nhiệm cao, tuân thủ giáo huấn Hội Thánh về điều hòa sinh sản",
    w: [
      "Hoàn cảnh kinh tế và mong muốn riêng của hai vợ chồng là đủ",
      "Lời khuyên của bác sĩ và quy định của Nhà nước về số con",
      "Theo ý kiến của cha mẹ hai bên và phong tục dòng họ",
    ],
  },
  {
    n: 22,
    q: "Việc sinh sản con cái có ý nghĩa như thế nào trong đời sống hôn nhân?",
    a: "Được vinh dự cộng tác với Thiên Chúa trong việc tạo dựng; con cái là hoa quả tốt đẹp của tình yêu, góp phần làm đông thêm nhân loại và Hội Thánh",
    w: [
      "Chủ yếu để nối dõi tông đường và có người phụng dưỡng cha mẹ khi về già",
      "Là nghĩa vụ với dòng họ, không liên quan gì đến tình yêu vợ chồng",
      "Là chuyện riêng của vợ chồng, có hay không có con cũng không có ý nghĩa gì",
    ],
  },
  {
    n: 23, essay: true, ref: true,
    q: "Để đạt kết quả tốt trong việc giáo dục con cái, cha mẹ cần phải làm gì?",
    a: "Yêu thương và làm gương sáng; vợ chồng đồng lòng, gần gũi lắng nghe và đồng hành với con; giáo dục cả đức tin lẫn nhân bản",
    w: [
      "Cho con học thật nhiều lớp thêm, còn việc đạo thì để giáo xứ lo",
      "Nghiêm khắc, dùng hình phạt là chính để con sợ mà vâng lời",
      "Chiều theo mọi ý muốn của con để con luôn được vui",
    ],
    note: "Câu tự luận – tờ giấy không ghi đáp án. Đây là ý chính để trả lời, nên đối chiếu lại với sách/cha giảng.",
  },
  {
    n: 24, ref: true,
    q: "Tình yêu vợ chồng có những đặc tính nào?",
    a: "Nhân linh (cả thể xác lẫn tinh thần), toàn diện, trung thành – độc hữu, phong phú (sinh hoa trái)",
    w: [
      "Lãng mạn, tự do, có thời hạn, tùy theo cảm xúc",
      "Say mê, chiếm hữu, ghen tuông, đòi hỏi",
      "Hợp nhau về tính cách, kinh tế, gia thế và học vấn",
    ],
    note: "Tờ giấy ghi “4” (4 đặc tính). Theo Thông điệp Humanae Vitae số 9.",
  },
  {
    n: 25, ref: true,
    q: "Luân lý tính dục trong đời sống hôn nhân là gì?",
    a: "Hành vi vợ chồng phải giữ trọn hai ý nghĩa kết hợp và truyền sinh, không được tách rời; vợ chồng trao hiến cho nhau trong yêu thương và chung thủy",
    w: [
      "Vợ chồng được tự do làm mọi điều miễn là cả hai đồng ý, kể cả dùng biện pháp tránh thai nhân tạo",
      "Đời sống vợ chồng chỉ được phép khi muốn có con, ngoài ra đều là tội",
      "Đó là chuyện riêng tư của vợ chồng, Hội Thánh không có giáo huấn gì",
    ],
    note: "Tờ giấy chỉ ghi số tham chiếu. Đáp án tham khảo theo Humanae Vitae số 12 và Giáo lý Hội Thánh Công giáo số 2366–2369.",
  },
  {
    n: 26,
    q: "Vì sao cha mẹ cần phải có kế hoạch giáo dục và định hướng cho con cái?",
    a: "Vì đó là quyền và bổn phận của cha mẹ",
    w: [
      "Vì luật Nhà nước bắt buộc",
      "Để sau này con cái phụng dưỡng cha mẹ",
      "Không cần, con lớn lên tự biết định hướng",
    ],
  },
  {
    n: 27, ref: true,
    q: "Để tình yêu được triển nở thì vợ chồng phải làm gì?",
    a: "Đối thoại, cảm thông, tôn trọng và tha thứ cho nhau; cùng cầu nguyện và lãnh nhận các bí tích",
    w: [
      "Mỗi người tự lo việc riêng, không can thiệp vào nhau",
      "Chỉ cần kinh tế đầy đủ thì tình yêu tự triển nở",
      "Giữ kín cảm xúc, tránh nói chuyện để khỏi cãi nhau",
    ],
    note: "Tờ giấy chỉ ghi số tham chiếu – đáp án tham khảo, nên đối chiếu lại với sách.",
  },
  {
    n: 28,
    q: "Các bí tích giúp ích gì trong đời sống hôn nhân gia đình?",
    a: "Ban nhiều ơn sủng giúp vợ chồng chu toàn trách nhiệm với nhau và với con cái",
    w: [
      "Chỉ là nghi thức truyền thống, không giúp gì thêm",
      "Giúp gia đình giàu có, làm ăn phát đạt",
      "Chỉ cần lãnh một lần lúc cưới là đủ cho cả đời",
    ],
  },
  {
    n: 29, essay: true, ref: true,
    q: "Để thực hiện dấu chỉ tình yêu sau khi cử hành bí tích hôn phối, đôi bạn sẽ nói với nhau điều gì?",
    a: "“Em (anh) …, hãy nhận chiếc nhẫn này làm dấu chỉ tình yêu và lòng chung thủy của anh (em). Nhân danh Cha và Con và Thánh Thần.”",
    w: [
      "“Anh (em) hứa sẽ lo cho em (anh) đầy đủ về vật chất suốt đời.”",
      "“Chúng ta sẽ sống với nhau đến khi nào còn hợp nhau.”",
      "“Từ nay tài sản của anh (em) cũng là của em (anh).”",
    ],
    note: "Câu tự luận – đây là lời trao nhẫn trong nghi thức hôn phối.",
  },
  {
    n: 30, ref: true,
    q: "Những tội nào xúc phạm đến phẩm giá hôn nhân?",
    a: "Ngoại tình, ly dị, đa thê, loạn luân, sống chung tự do (không hôn phối)",
    w: [
      "Cãi nhau, giận hờn, không nói chuyện với nhau",
      "Không đi lễ Chúa nhật, không đọc kinh tối",
      "Cưới hỏi đơn giản, không tổ chức tiệc",
    ],
    note: "Tờ giấy chỉ ghi số tham chiếu. Theo Giáo lý Hội Thánh Công giáo số 2380–2391.",
  },
  {
    n: 31, essay: true, ref: true,
    q: "Trong khi cử hành bí tích hôn phối, đôi bạn phải cam kết với nhau điều gì?",
    a: "Nhận nhau làm vợ chồng, hứa giữ lòng chung thủy khi thịnh vượng cũng như lúc gian nan, khi mạnh khỏe cũng như lúc đau yếu, để yêu thương và tôn trọng nhau mọi ngày suốt đời",
    w: [
      "Hứa sống chung khi còn yêu nhau, nếu không hợp thì chia tay trong hòa bình",
      "Hứa lo cho nhau đầy đủ về kinh tế, nhà cửa và giúp con cái thành đạt",
      "Hứa vâng lời cha mẹ hai bên trong mọi việc lớn nhỏ của gia đình",
    ],
    note: "Câu tự luận – đây là lời ưng thuận (cam kết) trong nghi thức hôn phối.",
  },
  {
    n: 32, essay: true, ref: true,
    q: "Theo bạn hôn nhân nghĩa là gì, việc hôn nhân nhằm mục đích gì?",
    a: "Hôn nhân là giao ước, qua đó một người nam và một người nữ kết hợp thành cộng đồng trọn đời sống; nhằm lợi ích của đôi bạn, sinh sản và giáo dục con cái",
    w: [
      "Hôn nhân là hợp đồng dân sự giữa hai người, nhằm hỗ trợ nhau về kinh tế và có thể chấm dứt",
      "Hôn nhân là sự sắp đặt của hai gia đình, nhằm môn đăng hộ đối và nối dõi tông đường",
      "Hôn nhân là việc sống chung khi yêu nhau, nhằm thỏa mãn tình cảm riêng của mỗi người",
    ],
    note: "Câu tự luận. Theo Giáo luật điều 1055 §1 (định nghĩa + mục đích hôn nhân, xem thêm câu 2).",
  },
  {
    n: 33,
    q: "Khuôn mẫu của tình yêu vợ chồng là gì?",
    a: "Là tình yêu của Đức Kitô đối với Hội Thánh",
    w: [
      "Là tình yêu lãng mạn trong tiểu thuyết",
      "Là tình bạn giữa hai người hợp tính nhau",
      "Là tình yêu của ông bà, cha mẹ mình",
    ],
  },
  {
    n: 34,
    q: "Tại sao tôn giáo có vai trò quan trọng trong đời sống hôn nhân và gia đình?",
    a: "Vì tôn giáo ảnh hưởng đến lối suy nghĩ, cách cư xử và việc giáo dục con cái",
    w: [
      "Vì tôn giáo giúp gia đình được xã hội nể trọng",
      "Vì đó là truyền thống dòng họ bắt buộc phải giữ",
      "Tôn giáo không quan trọng, chỉ cần yêu nhau là đủ",
    ],
  },
  {
    n: 35,
    q: "Đâu là nghi thức chính yếu của việc kết hôn Công giáo?",
    a: "Đôi bạn nắm tay nhau, nói lời cam kết (trao lời ưng thuận) trước mặt Hội Thánh",
    w: [
      "Trao nhẫn cưới cho nhau",
      "Ký tên vào sổ hôn phối",
      "Linh mục đọc bài Tin Mừng",
    ],
  },
  {
    n: 36, star: true, ref: true,
    q: "Ai đã lập nên hôn nhân?",
    a: "Thiên Chúa",
    w: ["Nhà nước", "Con người tự đặt ra", "Ông bà tổ tiên"],
    note: "Tờ giấy chỉ ghi số tham chiếu. Giáo lý Hội Thánh Công giáo số 1603: chính Thiên Chúa là tác giả của hôn nhân.",
  },
];

// Ý chính để đối chiếu ở chế độ Tự luận.
// Mỗi phần tử là một ý; các cách viết tương đương ngăn cách bằng "|".
// Tiền tố "^" = câu trả lời phải MỞ ĐẦU bằng từ đó (dùng cho câu có/không, để "không có tội" không bị tính là "có").
// So khớp không phân biệt dấu/hoa thường; app tự hiểu viết tắt ko, đc, vc, gd, hn, ht…
window.KEYPOINTS = {
  1: ["một vợ một chồng|1 vợ 1 chồng|1v1c|đơn hôn", "bất khả phân ly|không ly dị|không được ly dị|không thể ly dị|không bao giờ ly dị|vĩnh viễn"],
  2: ["yêu thương|thương yêu|lợi ích của đôi bạn", "sinh sản|sinh con", "giáo dục con"],
  3: ["Thiên Chúa|Chúa"],
  4: ["12|mười hai"],
  5: ["4|bốn"],
  6: ["5|năm"],
  7: ["vợ chồng|đôi bạn|đôi tân hôn|cô dâu chú rể"],
  8: ["giám mục", "linh mục", "phó tế"],
  9: ["đời sống hôn nhân|sống đẹp|sống tốt|sống tốt đẹp", "giáo dục con"],
  10: ["làm chủ giới tính|làm chủ bản thân|tự chủ", "khiết tịnh"],
  11: ["tà dâm", "tội trọng", "bí tích|rước lễ|hiệp thông"],
  12: ["phá thai"],
  13: ["^có", "tội trọng", "giết người|đồng lõa"],
  14: ["^có", "tội|đồng lõa"],
  15: ["^không"],
  16: ["hiếu thảo|thảo kính|kính trọng|hiếu kính", "cha mẹ"],
  17: ["đức tin", "nhân bản"],
  18: ["^không", "hàng dọc|trực hệ", "mọi cấp|các cấp|vô hiệu"],
  19: ["^được", "cấp 5|cấp năm"],
  20: ["tham dự|tham gia", "sự sống", "sứ mạng|sứ vụ"],
  21: ["lương tâm", "trách nhiệm", "giáo huấn|Hội Thánh|Giáo hội"],
  22: ["cộng tác", "tạo dựng|sáng tạo", "hoa quả|kết quả|hoa trái", "nhân loại"],
  23: ["yêu thương", "gương sáng|làm gương", "đồng lòng|đồng thuận|hiệp nhất", "lắng nghe|đồng hành|gần gũi", "đức tin", "nhân bản"],
  24: ["nhân linh|nhân bản|thể xác", "toàn diện|trọn vẹn", "trung thành|chung thủy|độc hữu", "phong phú|hoa trái|truyền sinh"],
  25: ["kết hợp", "truyền sinh|sinh sản", "không tách rời|không được tách rời|gắn liền", "trao hiến|yêu thương|chung thủy"],
  26: ["quyền", "bổn phận|trách nhiệm|nghĩa vụ"],
  27: ["đối thoại|trò chuyện|nói chuyện", "cảm thông|thông cảm|hiểu nhau", "tôn trọng", "tha thứ", "cầu nguyện", "bí tích"],
  28: ["ơn sủng|ân sủng|ơn Chúa|ban ơn", "chu toàn|trách nhiệm|bổn phận"],
  29: ["nhận chiếc nhẫn|nhận nhẫn|chiếc nhẫn", "dấu chỉ", "tình yêu", "chung thủy", "nhân danh Cha"],
  30: ["ngoại tình", "ly dị|ly hôn", "đa thê|nhiều vợ", "loạn luân", "sống chung|sống thử|kết hợp tự do"],
  31: ["chung thủy", "thịnh vượng|gian nan", "mạnh khỏe|đau yếu", "yêu thương", "tôn trọng", "suốt đời|trọn đời|mọi ngày"],
  32: ["giao ước", "người nam|người nữ|một nam một nữ", "trọn đời|suốt đời", "lợi ích|yêu thương", "sinh sản|sinh con", "giáo dục con"],
  33: ["Đức Kitô|Chúa Kitô|Chúa Giêsu|Đức Giêsu", "Hội Thánh|Giáo hội"],
  34: ["suy nghĩ", "cư xử|hành xử", "giáo dục con"],
  35: ["nắm tay|trao tay", "cam kết|ưng thuận|lời hứa", "Hội Thánh|Giáo hội"],
  36: ["Thiên Chúa|Chúa"],
};
window.QUESTIONS.forEach(function (q) { q.k = window.KEYPOINTS[q.n] || [q.a]; });
