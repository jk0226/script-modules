/*************************************
 B612 咔叽 会员状态解锁（小火箭版）
 来源：chxm1023/Rewrite 4gexj.js（2025-01-08，@ddm1023）
 仅改写订阅状态接口的响应体，不读取、不上传任何数据
*************************************/
(function () {
  var id;
  var url = $request.url;

  if (url.indexOf('purchase-foodiecn-api.yiruikecorp.com') !== -1) {
    id = 'com.linecorp.Foodiecn.subscribe.oneyear';
  } else if (url.indexOf('purchase-qingtu-api.b612kaji.com') !== -1) {
    id = 'com.photovision.camera.subscribe.plan.oneyear';
  } else if (url.indexOf('user-kaji-api.b612kaji.com') !== -1) {
    id = 'com.campmobile.snowcamera.vip.oneyear';
  } else if (url.indexOf('purchase-tianyan-api.tianyancam.com') !== -1) {
    id = 'com.yiruike.sodacn.subscribe.oneyear';
  } else {
    $done({});
    return;
  }

  $done({
    body: JSON.stringify({
      result: {
        products: [
          {
            managed: false,
            status: 'ACTIVE',
            startDate: 1666666666666,
            productId: id,
            expireDate: 4092599349000
          }
        ],
        activated: true
      }
    })
  });
})();
