import Foundation
import React
import UIKit
import AppTrackingTransparency
import AdSupport
import PointClickSdk

@objc(PointClickOfferwallModule)
class PointClickOfferwallModule: NSObject {

  private var isInitialized = false
  private var initializing = false
  private var currentUserId: String?
  private var currentAppId: String?

  @objc
  static func requiresMainQueueSetup() -> Bool { return true }

  @objc
  func showOfferwall(
    _ placementUid: String,
    pickerUid: String,
    title: String,
    buttonTemplateIdx: NSNumber
  ) {
    DispatchQueue.main.async {
      guard !self.initializing else {
        NSLog("[PointClick] showOfferwall skipped — init in progress")
        return
      }
      self.requestATTIfNeeded { [weak self] in
        guard let self = self else { return }
        if !self.isInitialized || self.currentAppId != placementUid {
          self.initAndShow(appId: placementUid, userId: pickerUid, title: title)
        } else if self.currentUserId != pickerUid {
          PointClick.shared.setUser(userId: pickerUid)
          self.currentUserId = pickerUid
          self.presentOfferwall()
        } else {
          self.presentOfferwall()
        }
      }
    }
  }

  private func requestATTIfNeeded(completion: @escaping () -> Void) {
    if #available(iOS 14, *) {
      let status = ATTrackingManager.trackingAuthorizationStatus
      if status == .notDetermined {
        ATTrackingManager.requestTrackingAuthorization { _ in
          DispatchQueue.main.async { completion() }
        }
        return
      }
    }
    completion()
  }

  private func initAndShow(appId: String, userId: String, title: String) {
    initializing = true
    NSLog("[PointClick] initialize appId=%@ userId=%@", appId, userId)
    PointClick.shared.initialize(appId: appId, userId: userId) { [weak self] result in
      DispatchQueue.main.async {
        guard let self = self else { return }
        self.initializing = false
        switch result {
        case .success:
          self.isInitialized = true
          self.currentAppId = appId
          self.currentUserId = userId
          NSLog("[PointClick] initialize success")
          self.presentOfferwall()
        case .failure(let error):
          NSLog("[PointClick] initialize failed: %@", error.localizedDescription)
        }
      }
    }
  }

  private func presentOfferwall() {
    guard let topVC = Self.topViewController() else {
      NSLog("[PointClick] presentOfferwall: top view controller not found")
      return
    }
    let ui = PointClickUI()
    ui.show(on: topVC)
  }

  private static func topViewController(
    base: UIViewController? = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .flatMap { $0.windows }
      .first(where: { $0.isKeyWindow })?.rootViewController
  ) -> UIViewController? {
    if let nav = base as? UINavigationController {
      return topViewController(base: nav.visibleViewController)
    }
    if let tab = base as? UITabBarController, let selected = tab.selectedViewController {
      return topViewController(base: selected)
    }
    if let presented = base?.presentedViewController {
      return topViewController(base: presented)
    }
    return base
  }
}
