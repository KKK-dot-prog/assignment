/* -------------------------------
   FUNCTION upDate()
--------------------------------*/
function upDate(previewPic) {

    // (a) Kiểm tra sự kiện có chạy không
    console.log("Mouse entered!");
    
    // (b) In ra alt và src của hình nhỏ
    console.log("Alt: " + previewPic.alt);
    console.log("Source: " + previewPic.src);

    // (c) Đổi text trong #image thành alt của hình nhỏ
    document.getElementById("image").innerHTML = previewPic.alt;

    // (e) Đổi background-image thành hình nhỏ
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

/* -------------------------------
   FUNCTION unDo()
--------------------------------*/
function unDo() {

    // (a) Trả background-image về rỗng theo yêu cầu
    document.getElementById("image").style.backgroundImage = "url('')";

    // (b) Trả text về mặc định
    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}
