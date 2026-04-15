<template>
  <el-main class="bg table_wrap">
    <el-form label-position="right" :model="query" class="form p_4" label-width="120">
      <el-row class="rows row1">

          
                                                              <el-col :xs="24" :sm="24" :lg="8" class="el_form_search_wrap" v-if="$check_field('get','product_name')">
                      <el-form-item label="商品名称">
                                                      <el-input v-model="query.product_name"></el-input>
                                                </el-form-item>
                    </el-col>
                                                                                                                                                                                                        </el-row>
      <el-row class="rows row2">
      	<el-col :xs="24" :sm="24" :lg="24" class="search_btn_wrap search_btns">
         <el-col :xs="24" :sm="10" :lg="8" class="search_btn_1 search_btn_wrap_1 btns">
                              <el-button type="primary" @click="search()" class="search_btn_find">查询</el-button>
                <el-button @click="reset()" style="margin-right: 74px;" class="search_btn_reset">重置</el-button>
                                                                    <el-button v-if="$check_action('/benefits_mall/table','add') || $check_action('/benefits_mall/view','add')" @click="$router.push('./view?')" class="add">添加</el-button>
            <el-button v-if="$check_action('/benefits_mall/table','del') || $check_action('/benefits_mall/view','del')" class="search_btn_del" type="danger" @click="delInfo()">删除</el-button>
                        </el-col>
       
        </el-col>
      </el-row>
    </el-form>
	    <el-table :data="list" @selection-change="selectionChange" @sort-change="$sortChange" style="width: 100%" id="dataTable" row-key="benefits_mall_id" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
			:default-expand-all="isExpandAll" ref="tableRef">
	                <el-table-column fixed type="selection" tooltip-effect="dark" width="55">
            </el-table-column>
                                                  <el-table-column prop="product_name" @sort-change="$sortChange" label="商品名称"                                v-if="$check_field('get','product_name')" min-width="200">
                  {
                    <template slot-scope="scope">
                                          {{ scope.row['product_name'] }}
                                                            </template>
                  }
                                </el-table-column>
                                              <el-table-column prop="number_of_exchange_coins" @sort-change="$sortChange" label="兑换币数"                                v-if="$check_field('get','number_of_exchange_coins')" min-width="200">
                  {
                    <template slot-scope="scope">
                                          {{ scope.row['number_of_exchange_coins'] }}
                                                            </template>
                  }
                                </el-table-column>
                                              <el-table-column prop="publication_date" @sort-change="$sortChange" label="发布日期"                                v-if="$check_field('get','publication_date')" min-width="200">
                                      <template slot-scope="scope">
                                          {{ $toTime(scope.row["publication_date"],"yyyy-MM-dd") }}
                                                            </template>
                                </el-table-column>
                                              <el-table-column prop="cover_image" @sort-change="$sortChange" label="封面图片"                                v-if="$check_field('get','cover_image')" min-width="200">
                                      <template slot-scope="scope">
                      <el-image style="width: 100px; height: 100px" :src="$fullUrl(scope.row['cover_image'])"
                                :preview-src-list="[$fullUrl(scope.row['cover_image'])]">
                        <div slot="error" class="image-slot">
                          <img src="../../../public/img/error.png" style="width: 90px; height: 90px" />
                        </div>
                      </el-image>
                    </template>
				                </el-table-column>
                                              <el-table-column prop="redemption_instructions" @sort-change="$sortChange" label="兑换须知"                                v-if="$check_field('get','redemption_instructions')" min-width="200">
                  {
                    <template slot-scope="scope">
                                          {{ scope.row['redemption_instructions'] }}
                                                            </template>
                  }
                                </el-table-column>
                    				        
        
                                      <el-table-column prop="extra" @sort-change="$sortChange" label="信息" min-width="300" v-if="hasExtraData" >
        <template slot-scope="scope">
          <div v-for="(value, key) in JSON.parse(scope.row.extra || '{}')" :key="key">{{ key }}：{{ value }}</div>
        </template>
      </el-table-column>
      <el-table-column sortable prop="create_time" label="创建时间" min-width="200">
        <template slot-scope="scope">
          {{ $toTime(scope.row["create_time"],"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>

      <el-table-column sortable prop="update_time" label="更新时间" min-width="200">
        <template slot-scope="scope">
          {{ $toTime(scope.row["update_time"],"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>

        
        
        
        
                        <el-table-column fixed="right" label="操作" min-width="120" v-if="$check_action('/benefits_mall/table','set') || $check_action('/benefits_mall/view','set') || $check_action('/benefits_mall/view','get')
					 ">
        

      <template slot-scope="scope">
        <router-link class="el-button el-button--small is-plain el-button--success" style="margin: 5px !important;"
                     v-if="$check_action('/benefits_mall/table','set') || $check_action('/benefits_mall/view','set') || $check_action('/benefits_mall/view','get')"
                                 :to="'./view?' + field + '=' + scope.row[field]"
                                 size="small">
          <span>详情</span>
        </router-link>
                                                            <router-link v-if="$check_comment('/benefits_mall/table')" class="el-button el-button--small is-plain el-button--primary"
                             :to="'../comment/table?size=10&page=1&source_table=benefits_mall&source_field=' + field + '&source_id=' + scope.row[field]" size="small">
                  查看评论
                </router-link>
                                  		  		                    </template>
    </el-table-column>

    </el-table>
					    <!-- 分页器 -->
    <div class="mt text_center">
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                     :current-page="query.page" :page-sizes="[7, 10, 30, 100]" :page-size="query.size"
                     layout="total, sizes, prev, pager, next, jumper" :total="count">
      </el-pagination>
    </div>
    <!-- /分页器 -->
                                                                                                      <el-dialog title="重要提醒" :visible.sync="showModal" width="400px" :before-close="closeModal">
			<div style="text-align: center">
				<p style="margin-bottom: 16px; font-size: 16px; color: #333;">
				当前有数据达到预警值！
				</p>
				<p style="color: #666;">{{ message }}</p>
			</div>
			<div slot="footer" class="dialog-footer">
				<el-button @click="closeModal">取消</el-button>
				<el-button type="primary" @click="closeModal">确定</el-button>
			</div>
		</el-dialog>


  </el-main>
</template>
<script>
  import mixin from "@/mixins/page.js";
                        export default {
    mixins: [mixin],
    components: {
        },
    data() {
      return {
			    					        // 弹框
        showModal: false,
        // 获取数据地址
        url_get_list: "~/api/benefits_mall/get_list",
        url_del: "~/api/benefits_mall/del?",

        // 字段ID
        field: "benefits_mall_id",
													        // 查询
        query: {
          "size":  7,
          "page": 1,
                                                                      "product_name": "",
                                                                                                                                                                                                                    "login_time": "",
          "create_time": "",
					"orderby": `create_time desc`
        },

                  // 数据
        list: [],
                                                                                                                                                                                                                                                                                                                                                                        		  		  message: '',
		        // 控制展开状态
				isExpandAll: true,
				// 存储展开的行
				expandKeys: [],
        prevSelection: [],
      }
    },
    methods: {
  	                // 关闭弹框
      closeModal(){
        this.showModal = false;
      },
        		  /**
		   * @description 获取到列表事件
		   * @param {Object} res 响应结果
		   */
		  get_list_after: function get_list_after(res, func, url) {
		  	let _this = this
				    			    			    			    			    			  },

        
                                                                                                                                                                                                                                            
        
        
        
                                                                                                                                                                                                  async delInfo() {
            var list = this.selection;
            if (list.length === 0) {
              this.$message({
                type: 'info',
                message: '选择对象不能为空!'
              });
              return;
            }
        for (let i = 0; i < list.length; i++) {
					let type = list[i];
					let res
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      				}
            this.$confirm('删除后数据将无法恢复，请确认是否删除？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning',
              cancelButtonClass: "custom-cancel-btn"
            }).then(async () => {
                      await this.delAll(list);
                    }).catch(() => {
              this.$message({
                type: 'info',
                message: '已取消删除'
              });
            });
          },
		      deleteRow(index, rows) {
        rows.splice(index, 1);
      },
          },
	    created() {
                                                                                                                                                                                            },
    computed: {
			hasExtraData() {
				return this.list.some(item => item.extra && item.extra.trim() !== '');
			}
		}
  }
</script>

<style type="text/css">
  .bg {
    background: white;
  }

  .form.p_4 {
    padding: 1rem;
  }

  .form .el-input {
    width: initial;
  }

  .mt {
    margin-top: 1rem;
  }

  .text_center {
    text-align: center;
  }

  .float-right {
    float: right;
  }


  .modal_wrap{
    width: 100vw;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(0,0,0,0.5);
    z-index: 9999999999;
  }
  .el-date-editor .el-range-separator{
  	width: 10% !important;
  }
  .num_range {
    display: flex;
    align-items: center;
  }
  
  .num_range_span {
    font-size: 28px;
  }
  td > .cell > a, td > .cell > span, td > .cell {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		overflow: hidden;
		text-overflow: ellipsis;
	}
  .expand-all {
		margin-top: 10px;
	}
	.el-table__indent, .el-table__placeholder {
		display: inline-block !important;
	}
.route-map-dialog {
  display: flex;
  height: 500px;
}

.route-map-left {
  flex: 1;
  position: relative;
  height: 100%;
  background: #f5f5f5;
}

.route-map-container {
  width: 100%;
  height: 100%;
}

.route-map-loading {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  color: #409eff;
  font-size: 14px;
}

.route-map-right {
  width: 320px;
  padding-left: 20px;
  overflow-y: auto;
  border-left: 1px solid #eee;
}

.route-map-info-row {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.route-map-info-label {
  font-weight: bold;
  margin-bottom: 5px;
  color: #333;
}

.route-map-info-value {
  color: #666;
  line-height: 1.5;
  font-size: 14px;
}
.el-message-box__btns .custom-cancel-btn{
  color: #606266;
}
</style>
