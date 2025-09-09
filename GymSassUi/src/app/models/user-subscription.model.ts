export interface UserSubscription {
    status: number
    Message: string
    success: boolean
}

export interface ADDUserSubscriptionData extends UserSubscription {
    data: any
}

export interface GetAllSubscriptionUsers extends UserSubscription {
    data: any
}

export interface SubscriptionPaggi extends UserSubscription {
    data: any;
    totalItems: number;
}

export interface GetSubscriptionUserById extends UserSubscription {
    data: any;

}
export interface DeleteSubscriptionUser extends UserSubscription {
    data: any;

}