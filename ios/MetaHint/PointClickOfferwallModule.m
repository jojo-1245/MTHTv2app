#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(PointClickOfferwallModule, NSObject)

RCT_EXTERN_METHOD(showOfferwall:(NSString *)placementUid
                  pickerUid:(NSString *)pickerUid
                  title:(NSString *)title
                  buttonTemplateIdx:(nonnull NSNumber *)buttonTemplateIdx)

@end
