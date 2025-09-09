import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ADDUserSubscriptionData, DeleteSubscriptionUser, GetAllSubscriptionUsers, GetSubscriptionUserById, SubscriptionPaggi } from '../models/user-subscription.model';
import { environment } from 'src/environment';

@Injectable({
  providedIn: 'root'
})
export class UserSubscriptionService {

  constructor(private http: HttpClient) { }

  addSubscriptionUser(data: any): Observable<ADDUserSubscriptionData> {
    return this.http.post<ADDUserSubscriptionData>( environment.apiUrl +  'UserSubscription/AddSubscriptionUser', data).pipe(map(res => res as ADDUserSubscriptionData));
  }

  getAllSubscriptionUsers(): Observable<GetAllSubscriptionUsers> {
    return this.http.get<GetAllSubscriptionUsers>(environment.apiUrl + 'UserSubscription/GetAllSubscriptionUsers').pipe(map(res => res as GetAllSubscriptionUsers));
  } 

  subscriptionPagination(payload: any): Observable<SubscriptionPaggi> {
    return this.http.post<SubscriptionPaggi>(environment.apiUrl + 'UserSubscription/SubscriptionPaggi', payload).pipe(map(res => res as SubscriptionPaggi));
  } 

  getSubscriptionUserById(id: number): Observable<GetSubscriptionUserById> {
    return this.http.get<GetSubscriptionUserById>(environment.apiUrl + 'UserSubscription/GetSubscriptionUserById/' + id).pipe(map(res => res as GetSubscriptionUserById));
  } 

  inActiveSubscriptionUser(id: number): Observable<DeleteSubscriptionUser> {
    return this.http.delete<DeleteSubscriptionUser>(environment.apiUrl + 'UserSubscription/DeleteSubscriptionUser/' + id).pipe(map(res => res as DeleteSubscriptionUser));
  } 
}
