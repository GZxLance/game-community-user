<template>
	<div class="diy_details page_props_mall" id="props_mall_details">

		<div class='warp_dt_box'>
		<div class='warp'>
			<div class='container'>
				<div class='row'>
					<div class='col'>
						<div class='card_props_mall'>
							<div_props_mall :obj="obj"></div_props_mall>

						</div>
					</div>
				</div>
			</div>
		</div>
		
</div>
	</div>
</template>

<script>
	import div_props_mall from "@/components/diy/div_props_mall.vue";
	import mixin from "@/mixins/page.js";
	export default {
		mixins:[mixin],
		components:{
			div_props_mall
		},
		data(){
			return{
				url_get_obj: "~/api/props_mall/get_obj?",

				field: "props_mall_id",

				obj: {
				},

				query: {
						"ordering_instructions": "",
						"props_mall_id":0,
					like: 0,
				},
				// 点赞
				praise: 0,
				// 点赞状态
				state_praise: false,
			}
		},
		methods:{
			async get_obj_after(json) {
				// 判断是否获取到数据
				if (json && json.result && json.result.obj) {
					console.log(json.result.obj)
							var obj = json.result.obj;
					this.obj = obj
					}
			},
	
		},

		mounted() {
		},

	}
</script>

<style>
.qecode {
  display: flex;
  align-content: center;
  width: 270px;
  background: white;
  position: absolute;
  left: 20%;
  top: 20px;
  z-index: 999;
}
.qecodeImg {
  display: flex;
  flex-direction: column;
  align-content: center;
  text-align: center;
  padding-top: 10px;
  margin: 0 auto;
}
.btn_share{
	display: inline-block;
	position: relative;
	top: 15px;
	background: rgb(240, 238, 238);
	border: 1px solid #ccc;
	height: 38px;
	margin-left: 10px;
	padding: 3px 10px;
	cursor: pointer;
	overflow: hidden;
	border-radius: 5px;
}
.btn_share_icon{
	width: 30px;
	height: 28px;
	float: left;
	margin-right: 10px;
}
.share_box{
	display: none;
	float: left;
}
.share_box img{
	width: 30px;
	height: 28px;
	margin-right: 10px;
}
.btn_share:hover .share_box{
	display: block;
}

.chek-box {
  margin-top: 20px;
  padding: 1.5rem 0;
  box-sizing: border-box;
}
.check-item-list {
  width: 100%;
}
.check-item-list .check-item-li .check-item {
  width: 100%;
  height: 70px;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 10px;
  box-sizing: border-box;
  background-color: #f0f0f0;
  line-height: 100%;
  position: relative;
  margin: 10px 0;
  cursor: pointer;
}
.check-item-list .check-item-li .check-item .image-container {
  display: block;
  width: 50px;
  height: 50px;
}
.check-item-list .check-item-li .check-item .check-item-title {
  width: 60%;
  margin-left: 10px;
}
.check-item-list .check-item-li .check-item .check-item-title > p:nth-child(1) {
  font-weight: bold;
  text-align: left;
  font-size: 16px;
}
.check-item-list .check-item-li .check-item .check-item-title > div {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 10px;
}
.check-item-list .check-item-li .check-item .check-item-btn {
  margin-left: auto;
}
.check-item-list .check-item-li .check-item-form {
  width: 100%;
  background-color: #fff;
  margin-top: 10px;
  padding: 10px 0;
  box-sizing: border-box;
}
.check-item-list .check-item-li .check-item-form form {
  margin: 0 auto !important;
}
.check-item-list .check-item-li .check-item-form form .el-form-item {
  margin-bottom: 15px;
}
.check-item-list .check-item-li .check-item-complete {
  border: 1px solid #007bff;
  overflow: hidden;
  position: relative;
}
.check-item-list .check-item-li .check-item-complete:before {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  border: 15px solid #007bff;
  border-bottom-color: transparent;
  border-left-color: transparent;
}
.check-item-list .check-item-li .check-item-complete:after {
  content: "";
  width: 8px;
  height: 4px;
  position: absolute;
  right: 3px;
  top: 3px;
  border: 2px solid #fff;
  border-bottom-color: transparent;
  border-left-color: transparent;
  transform: rotate(135deg);
}
.check-progress {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
}
.check-progress > p {
  margin-right: 10px;
}
.check-box {
  display: flex;
  flex-direction: column;
  padding: 15px;
  box-sizing: border-box;
}
.check-box .check-box-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
}
.check-box-desc img{
	width: 100%;
}
</style>
