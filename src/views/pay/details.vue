<template>
  <div class="page_pay" id="page_pay">
    <div class="warp">
      <div class="container">
        <div class="row">
          <div class="col-12 col-md-6">
            <b-card no-body style="">
              <template #header>
                <h4 class="text-center">总支付：￥{{ query.sum_price }}</h4>
              </template>
              <b-card-body>
                <b-tabs content-class="mt-3">
                  <b-tab title="微信" :active="true">
                    <div class="row">
                      <div class="col">
                        <div style="width: 50%;margin: 0 auto"><img src="../../../public/wx.png" width="100%"></div>
                        <b-card-footer style="margin-top: 10px" class="text-center">
                          <b-button variant="outline-primary" @click="pay" block
                          >支付</b-button
                          >
                        </b-card-footer>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab title="支付宝" :active="false">
                    <div class="row">
                      <div class="col">
                        <div style="width: 50%;margin: 0 auto"><img src="../../../public/alipay.png" width="100%"></div>
                        <b-card-footer style="margin-top: 10px" class="text-center">
                          <b-button variant="outline-primary" @click="pay" block
                          >支付</b-button
                          >
                        </b-card-footer>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab title="网银" :active="false">
                    <div class="row">
                      <div class="col">
                        <div style="width: 80%;margin: 0 auto;margin-top: 30px;">
                          <div style="width: 80%;margin: 0 auto;">
                            <div style="line-height: 40px">请输入网银账号：</div>
                          </div>
                          <div style="width: 80%;margin: 0 auto;">
                            <input v-model="pay_obj.account" placeholder="请输入网银账号" />
                          </div>
                        </div>
                        <div style="width: 80%;margin: 0 auto;margin-top: 20px;">
                          <div style="width: 80%;margin: 0 auto;">
                            <div style="line-height: 40px">请输入支付密码，6位数字：</div>
                          </div>
                          <div style="width: 80%;margin: 0 auto;">
                            <input placeholder="请输入密码" type="password" v-model="pay_obj.password" maxlength="6" />
                          </div>
                        </div>
                        <b-card-footer style="margin-top: 10px" class="text-center">
                          <b-button variant="outline-primary" @click="pay" block
                          >支付</b-button
                          >
                        </b-card-footer>
                      </div>
                    </div>
                  </b-tab>
				  				  <b-tab v-if="walletStatus==null || walletStatus==undefined" title="钱包" :active="false">
				      <div class="row">
				          <div class="col">
				              <div style="font-size:18px;width: 80%;margin: 0 auto;margin-top: 20px;">
				                  <div style="width: 80%;margin: 0 auto;">
				                      <div style="line-height: 40px">钱包余额</div>
				                  </div>
				                  <div style="width: 80%;margin: 0 auto;">
				                      <div style="font-size:20px;color:#FF0036;font-weight: bolder;">￥{{balance}}</div>
				                  </div>
				              </div>
				              <b-card-footer style="margin-top: 10px" class="text-center">
				                  <b-button variant="outline-primary" @click="pay('wallet')" block>支付</b-button>
				              </b-card-footer>
				          </div>
				      </div>
				  </b-tab>
				                  </b-tabs>
              </b-card-body>
            </b-card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mixin from "@/mixins/page.js";
export default {
  mixins: [mixin],

  components: {},
  data() {
    return {
      query: {
        sum_price: "",
        order_number:"",
        remark:"",
        selected: "",
        issuer_id: "",
      },
      pay_obj:{
        payActiveName:"微信",
        account:"",
        password:"",
        id:""
      },
      balance:0,
      walletStatus:null,
	  timer: null,
    };
  },

  methods: {
    async update_goods_inventory(o){
      await this.$get("~/api/goods/get_obj?", {"goods_id":o.goods_id}, (json) => {
        if (json.result && json.result.obj) {
          if (o.norms) {
            try {
              let list_fields = JSON.parse(json.result.obj.customize_field);
              let updatedFieldValue = null; // 用于保存更新后的 field_value（数组）

              list_fields = list_fields.map(item => {
                if (item.type === 'sku') {
                  try {
                    const fieldValue = typeof item.field_value === 'string' ? JSON.parse(item.field_value) : item.field_value;

                    if (Array.isArray(fieldValue)) {
                      const newFieldValue = fieldValue.map(subItem => {
                        if (subItem.sku_title === o.norms) {
                          if(subItem.sku_inventory > 0){
                            const newInventory = Number(subItem.sku_inventory) - Number(o.num);
                            return {
                              ...subItem,
                              sku_inventory: newInventory > 0 ? newInventory : 0
                            };
                          }
                        }
                        return subItem;
                      });
                      updatedFieldValue = newFieldValue;
                      return {
                        ...item,
                        field_value: JSON.stringify(newFieldValue)
                      };
                    }
                  } catch (e) {
                    console.error('解析 field_value 失败:', e);
                  }
                }
                return item;
              });
              if (!updatedFieldValue) {
                console.warn('未找到匹配的 SKU 规格:', o.norms);
                return;
              }
              this.$post('~/api/goods/set?goods_id=' + o.goods_id, {
                customize_field: JSON.stringify(list_fields),
                sales: Number(json.result.obj.sales)+Number(o.num)
              }).then(res => {
                if (res.result) {
                  if (json.result.obj.source_table && json.result.obj.source_field && json.result.obj.source_id) {
                    this.$post(`~/api/${json.result.obj.source_table}/set?${json.result.obj.source_field}=${json.result.obj.source_id}`, {
                      sku: JSON.stringify(updatedFieldValue)
                    }).then(res_sub => {
                      console.log('源表更新成功:', res_sub);
                    }).catch(err => {
                      console.error('源表更新失败:', err);
                    });
                  }
                  const minInventoryItems = updatedFieldValue.filter(subItem =>
                    subItem.sku_title === o.norms && Number(subItem.sku_inventory) <= 5
                  );

                  if (minInventoryItems.length > 0) {
                                      let message_inform = {
                      title: `商品库存不足`,
                      type: "通知",
                      content: `商品ID ${json.result.obj.goods_id} 的规格 "${o.norms}" 库存不足5件，请尽快补货`,
                      state: 1,
                      user_id: json.result.obj.user_id,
                    };
                    this.$post("~/api/message_inform/add", message_inform);
                                    }
                } else {
                  console.error('更新 goods 失败:', res.error);
                }
              }).catch(err => {
                console.error('请求失败:', err);
              });

            } catch (e) {
              console.error('解析 customize_field 失败:', e);
            }
          } else {
            if(json.result.obj.inventory > 0){ // 启用库存
                        let sum = Number(json.result.obj.inventory) - Number(o.num)
              let inventory = {"inventory":sum,"sales":Number(json.result.obj.sales)+Number(o.num)};
                        this.$post('~/api/goods/set?goods_id='+o.goods_id, inventory, (res) => {
                if(res.result && json.result.obj.source_table && json.result.obj.source_field && json.result.obj.source_id){
                  let inventory_sub = {"cart_inventory":inventory.inventory};
                  this.$post('~/api/'+json.result.obj.source_table+'/set?'+json.result.obj.source_field+'='+json.result.obj.source_id, inventory_sub, (res_sub) => {
                    console.log(res_sub)
                  })
                }
              })
                        if(sum<=5){
                let message_inform = {
                  title: '商品库存不足',
                  type: '通知',
                  content: '商品ID' + json.result.obj.goods_id + '的测试商品库存不足5件，请尽快进行补货',
                  state: 1,
                  user_id: json.result.obj.user_id
                }
                this.$post("~/api/message_inform/add",message_inform)
              }
                      }
          }
        }
      })
    },
    recharged(){
      let _this=this;
      _this.$post(
              "~/api/user/set?user_id=" + _this.$store.state.user.user_id, {
                balance:(Number(_this.walletStatus)+Number(_this.balance)).toFixed(2),
              },
              (res) => {
                _this.$toast('充值成功');
                setTimeout(function(){
                  _this.$router.go(-1)
                },2000)
              }
      );
    },
    pay(type = '') {
      let _this = this;
      if(this.walletStatus!=null){
        _this.recharged();
      }else{
        if(type=='wallet' && _this.balance<_this.query.sum_price){
          //钱包支付
          this.$toast("余额不足，支付失败")
          return false;
        }
        this.$post("~/api/order/set?order_number="+_this.query.order_number,{
          state:"已完成",
          remark:_this.query.remark,
          buy_type:type=='wallet'?3:1,
        },(res)=>{
          if(res.result){
            console.log(res.result);
            this.$get("~/api/order/get_list?", {"order_number":_this.query.order_number}, (json) => {
              if (json.result && json.result.list) {
                //修改数量
                const promises = [];
                for(let i=0;i<json.result.list.length;i++){
                  promises.push(_this.update_goods_inventory(json.result.list[i]));
                }
                Promise.all(promises).then(() => {
                  _this.$toast("支付成功",'success')
                  let message_inform = {
                    title: '用户支付订单成功',
                    type: '通知',
                    content: '订单 #' + _this.query.order_number + ' 已支付成功，金额 ¥' + _this.query.sum_price + '。请在24小时内发货！',
                    state: 1,
                    user_id: _this.query.issuer_id
                  }
                  _this.$post("~/api/message_inform/add",message_inform)
			            let paramsUserSet = {};
                    if(type=='wallet'){
                    paramsUserSet.balance=(Number(_this.balance)-Number(_this.query.sum_price)).toFixed(2);
                  }
                      _this.$post(
                          "~/api/user/set?user_id=" + _this.user.user_id,paramsUserSet,
                          (res) => {
                            _this.$router.push("/order/list")
                          }
                  );
                })
              }
            })
          }
        })
      }
    },
  },
  mounted() {
    this.walletStatus = this.$route.query.moneyNow;
    if(this.walletStatus!=undefined){
      this.query.sum_price=this.walletStatus;
    }
    this.balance=this.$store.state.user.balance;
  },
};
</script>

<style scoped>
.container {
  min-height: 800px;
}
</style>
