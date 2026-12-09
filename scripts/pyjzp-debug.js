/*
 片羽集调试版：命中时弹通知，便于确认是否拦截成功
*/
(function () {
  var url = $request.url || '';
  var raw = ($response && $response.body) ? $response.body : '';
  var hit = url.indexOf('getUserMemberShipInfo') !== -1;

  try {
    $notification.post(
      hit ? '片羽集：已替换响应' : '片羽集：其他请求',
      url.slice(0, 100),
      '响应体 ' + raw.length + ' 字节'
    );
  } catch (e) {}

  if (!hit) {
    $done({});
    return;
  }

  $done({
    body: JSON.stringify({
      meta: { message: '获取作者信息成功', code: 200 },
      data: { paytype: 1, expiretime: 'null' }
    })
  });
})();
