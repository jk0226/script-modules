/*
 片羽集照片日记 会员信息解锁（小火箭版）
 原作者：@liul0ng（Telegram @GieGie777）
 仅替换 getUserMemberShipInfo 的响应体，无网络请求、无数据上传
*/
var obj = {
  meta: {
    message: '获取作者信息成功',
    code: 200
  },
  data: {
    paytype: 1,
    expiretime: 'null'
  }
};

$done({ body: JSON.stringify(obj) });
