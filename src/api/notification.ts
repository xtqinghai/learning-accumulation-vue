import request from '@/utils/request';

const NOTIFICATION_BASE_URL = '/v1/notification';

const NotificationAPI = {
  getPage(queryParams?: NotificationPageQuery) {
    return request<any, PageResult<NotificationPageVO[]>>({
      url: `${NOTIFICATION_BASE_URL}/page`,
      method: 'get',
      params: queryParams
    });
  },

  getUnreadCount() {
    return request.get<never, NotificationUnreadVO>(`${NOTIFICATION_BASE_URL}/unread-count`);
  },

  markRead(id: number) {
    return request.put<never, void>(`${NOTIFICATION_BASE_URL}/${id}/read`);
  },

  markAllRead() {
    return request.put<never, void>(`${NOTIFICATION_BASE_URL}/read-all`);
  },

  delete(id: number) {
    return request.delete<never, void>(`${NOTIFICATION_BASE_URL}/${id}`);
  }
};

export default NotificationAPI;

export interface NotificationPageQuery extends PageQuery {
  type?: string;
  readStatus?: number;
}

export interface NotificationPageVO {
  id: number;
  type: string;
  title: string;
  content: string;
  businessType?: string;
  businessId?: string;
  actionUrl?: string;
  readStatus: number;
  readTime?: string;
  createTime: string;
  expireTime?: string;
}

export interface NotificationUnreadVO {
  unreadCount: number;
}
